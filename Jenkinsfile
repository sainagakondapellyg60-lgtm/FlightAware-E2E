pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                bat 'npx playwright test'
                //set TAGS=@ui && npm run test:tags
            }
        }
    }

   post {
    always {
        archiveArtifacts artifacts: 'logs/**/*', allowEmptyArchive: true

        archiveArtifacts artifacts: 'playwright-report/**/*', allowEmptyArchive: true

        archiveArtifacts artifacts: 'screenshots/**/*', allowEmptyArchive: true

        archiveArtifacts artifacts: 'allure-report/**/*', allowEmptyArchive: true
        archiveArtifacts artifacts: 'allure-results/**/*', allowEmptyArchive: true
    }
}
}