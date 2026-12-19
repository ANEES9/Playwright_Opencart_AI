// Jenkinsfile.windows
// Declarative Jenkins pipeline for Windows build agents


/*
Pipeline Stages:
1. Checkout: Checks out the source code from the repository.
2. Pull Test Image: Pulls the Docker Hub image that holds Node, npm packages and Playwright browsers,
   and copies .env.example to .env for non-secret config.
3. Run Tests in Docker: Runs the selected suite inside the image. The checked-out code is mounted
   into /app, so the latest code runs with the image's dependencies. Tests run headless.
4. Post Actions: Archives test reports, publishes JUnit and Allure reports, and cleans up allure-results on success.
5. Email Notification: Sends an email notification with the build status and links to the reports.
6. Parameters: Allows users to select the test suite and browser.

Requires Docker Desktop running on the Jenkins machine.
When package.json dependencies change, rebuild and push a new image tag and update TEST_IMAGE.

*/

pipeline {
  agent any
  tools {
    git 'Default'
  }
  options { timestamps() }
  parameters {
    choice(
      name: 'TEST_SUITE',
      choices: ['test:regression', 'test:e2e', 'test:master', 'test:sanity', 'test:smoke', 'test:api', 'test:web', 'test:datadriven'],
      description: 'Select the test suite to run'
    )
    choice(
      name: 'BROWSER',
      choices: ['chromium', 'firefox', 'webkit'],
      description: 'Select the browser for tests'
    )
  }
  environment {
    NODE_ENV = 'test'
    CI = '1'
    TEST_IMAGE = 'anees7861/playwright-opencart:1.0'
  }
  stages {
    stage('🔄 Checkout') {
      steps {
        checkout scm
      }
    }
    stage('🐳 Pull Test Image') {
      steps {
        powershell "docker pull ${env.TEST_IMAGE}"
        powershell 'Copy-Item .env.example .env -Force'
      }
    }

    stage('▶️ Run Tests in Docker') {
      steps {
        // Secrets come from Jenkins Credentials (ID: opencart-app-login) and are masked in logs.
        // "-e APP_EMAIL -e APP_PASSWORD" passes them into the container by name, so values never appear in the command.
        withCredentials([
          usernamePassword(credentialsId: 'opencart-app-login',
                           usernameVariable: 'APP_EMAIL',
                           passwordVariable: 'APP_PASSWORD')
        ]) {
          script {
            def suite = params.TEST_SUITE.replace('test:', '')   // e.g. test:regression -> regression
            // The Jenkins workspace (C:\\ProgramData\\Jenkins\\...) is read-only for Docker Desktop,
            // so the container writes reports to its own volumes and we copy them out with docker cp.
            powershell """
              \$name = "pw-opencart-\$env:BUILD_NUMBER"
              if (docker ps -aq -f "name=^\$name\$") { docker rm -f -v \$name | Out-Null }

              docker run --name \$name `
                -v "\${env:WORKSPACE}:/app" `
                -v /app/node_modules `
                -v /app/reports -v /app/test-results -v /app/custom-report `
                -v /app/allure-results -v /app/playwright-report `
                -e CI=1 -e APP_EMAIL -e APP_PASSWORD `
                ${env.TEST_IMAGE} `
                ${suite} --project=${params.BROWSER}
              \$rc = \$LASTEXITCODE

              # Always copy reports back to the workspace, even when tests fail
              foreach (\$d in 'reports','custom-report','allure-results') {
                Remove-Item "\$env:WORKSPACE\\\$d" -Recurse -Force -ErrorAction SilentlyContinue
                docker cp -q "\${name}:/app/\$d" "\$env:WORKSPACE"
              }
              docker rm -v \$name | Out-Null
              exit \$rc
            """
          }
        }
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'reports/**,custom-report/**,allure-results/**', allowEmptyArchive: true
      junit testResults: 'reports/results.xml', allowEmptyResults: true
      allure includeProperties: false, results: [[path: 'allure-results']]
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'reports',
        reportFiles: 'index.html',
        reportName: 'Playwright HTML Report'
      ])
      publishHTML([
        allowMissing: true,
        alwaysLinkToLastBuild: true,
        keepAll: true,
        reportDir: 'custom-report',
        reportFiles: '*.html',
        reportName: 'Custom Test Report'
      ])
      emailext(
        subject: "Jenkins Build: ${env.JOB_NAME} #${env.BUILD_NUMBER} - ${currentBuild.currentResult}",
        body: """
            <h2>Playwright Test Execution Report</h2>
            <p><b>Job:</b> ${env.JOB_NAME}</p>
            <p><b>Build:</b> #${env.BUILD_NUMBER}</p>
            <p><b>Status:</b> ${currentBuild.currentResult}</p>
            <p><b>Test Suite:</b> ${params.TEST_SUITE}</p>
            <p><b>Browser:</b> ${params.BROWSER}</p>
            <p>
              <a href="${env.BUILD_URL}">Open Jenkins Build</a> |
              <a href="${env.BUILD_URL}Playwright_20HTML_20Report">Open Playwright HTML Report</a> |
              <a href="${env.BUILD_URL}Custom_20Test_20Report">Open Custom Report</a>
            </p>
        """,
        to: "aneeshmohammed77@gmail.com", //Replace with the recipient's email address
        //from: "SENDER_EMAIL_ADDRESS", //Replace with the sender's email address
        replyTo: "aneeshmohammed77@gmail.com",  //Replace with the recipient's email address
        mimeType: "text/html" //Defines the format of the email body. text/html allows HTML formatting (tables, colors, bold text, links, etc.).
      )
    }
    success {
      script {
        powershell 'Remove-Item -Recurse -Force allure-results'
      }
    }
  }
}