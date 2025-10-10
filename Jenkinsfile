pipeline {
    agent any

    environment {
        // GitHub credentials ID stored in Jenkins
        GIT_CREDENTIALS = 'github-user-token'
    }

    triggers {
        // Poll GitHub every 5 minutes for changes
        pollSCM('H/5 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                // Clone the repo from GitHub
                git branch: 'main',
                    credentialsId: "${GIT_CREDENTIALS}",
                    url: 'https://github.com/CyberMammut/SlideStorm.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                // Navigate to your app folder
                dir('app') {
                    sh 'docker-compose build'
                }
            }
        }

        stage('Deploy Containers') {
            steps {
                dir('app') {
                    sh 'docker-compose up -d --remove-orphans'
                }
            }
        }

        stage('Cleanup Docker') {
            steps {
                sh 'docker image prune -f'
            }
        }
    }

    post {
        success {
            echo '✅ SlideStorm deployment successful.'
        }
        failure {
            echo '❌ SlideStorm deployment failed.'
        }
    }
}
