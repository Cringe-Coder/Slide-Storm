pipeline {
    agent any

    environment {
        // This assumes you’ve added your GitHub credentials in Jenkins
        GIT_CREDENTIALS = 'github-user-token'
    }

    triggers {
        // Check GitHub every 5 minutes for new commits
        pollSCM('H/5 * * * *')
    }

    stages {
        stage('Checkout') {
            steps {
                git branch: 'main',
                    credentialsId: "${GIT_CREDENTIALS}",
                    url: 'https://github.com/CyberMammut/SlideStorm.git'
            }
        }

        stage('Build Docker Images') {
            steps {
                dir('app') {
                    sh 'docker compose build'
                }
            }
        }

        stage('Deploy Containers') {
            steps {
                dir('app') {
                    sh 'docker compose up -d --remove-orphans'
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
            echo '✅ Deployment successful.'
        }
        failure {
            echo '❌ Deployment failed.'
        }
    }
}
