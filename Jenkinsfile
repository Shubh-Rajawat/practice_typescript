pipeline {
    agent any

    environment {
        IMAGE_NAME = "nss-frontend-app"
        CONTAINER_NAME = "nss-frontend-container"
        PORT = "5173"
    }

    stages {
        stage('Clone') {
            steps {
                git credentialsId: 'huzalabs-gitlab-cred', url: 'https://gitlab.com/minijust-nss/frontend.git'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh "docker build -t $IMAGE_NAME ."
            }
        }

        stage('Run Container') {
            steps {
                sh """
                docker rm -f $CONTAINER_NAME || true
                docker run -d -p ${PORT}:${PORT} --name $CONTAINER_NAME $IMAGE_NAME
                """
            }
        }
    }
}
