import jenkins.model.*
def commiter = 'initial_value'
pipeline {
    agent {
        label 'x64_docker'
    }
    options {
        // This is required if you want to clean before build
        skipDefaultCheckout(true)
    }

    stages {
        stage('scm clean & checkout') {
            steps {
                echo 'Cleaning Workspace and checking out project...'
                cleanWs(deleteDirs: true, disableDeferredWipeout: true)
                checkout scm
            }
        }

        stage('Set last commit author') {
            steps {
                script {
                    //nct-jenkins
                    commiter = sh(script: 'git show -s --pretty=%an', returnStdout: true).trim()
                }
            }
        }

        stage('Install') {
            when {
                expression { commiter != 'nct-jenkins'}
            }
            steps {
                script {
                    withCredentials([file(credentialsId: 'jenkins-npm-token', variable: 'jenkinsnpmtoken')]) {
                        writeFile file: './.npmrc', text: readFile(jenkinsnpmtoken)
                        sh 'yarn cache clean'
                        sh 'yarn'
                    }
                }
            }
        }
         stage('Prettier') {
             when {
                expression { commiter != 'nct-jenkins'}
            }
            steps {
                script {
                    sh 'yarn prettier:check'
                }
            }
        }
        stage('Linter') {
             when {
                expression { commiter != 'nct-jenkins'}
            }
            steps {
                script {
                    sh 'yarn lint:ci'
                }
            }
        }
        stage('Application Build') {
            when {
                expression { env.BRANCH_NAME == 'develop' ||  env.BRANCH_NAME == 'main' && commiter != 'nct-jenkins' }
            }
            steps {
                script {
                        sh 'npm config fix'
                        sh 'yarn build'
                }
            }
        }

        stage('Docker build and publish dev') {
            when {
                expression { env.BRANCH_NAME == 'develop' && commiter != 'nct-jenkins' }
            }
            environment {
                JENKINS_NEXUS_CREDS = credentials('jenkins')
            }
            steps {
                script {
sh "docker run --rm --privileged multiarch/qemu-user-static --reset -p yes"
sh "docker buildx inspect --bootstrap"
sh 'echo "$JENKINS_NEXUS_CREDS_PSW" | docker login --password-stdin -u "$JENKINS_NEXUS_CREDS_USR" -- registry.dev.noctuai.com'
sh 'echo "$JENKINS_NEXUS_CREDS_PSW" | docker login --password-stdin -u "$JENKINS_NEXUS_CREDS_USR" -- registry.noctuai.com'
sh "docker buildx build -t registry.dev.noctuai.com/nct/nct-standalone-frontend:\$(npm pkg get version --workspaces=false | tr -d '\"')-dev --push ."
sh "docker pull registry.dev.noctuai.com/nct/nct-standalone-frontend:\$(npm pkg get version --workspaces=false | tr -d '\"')-dev"
sh "docker tag registry.dev.noctuai.com/nct/nct-standalone-frontend:\$(npm pkg get version --workspaces=false | tr -d '\"')-dev registry.dev.noctuai.com/nct/nct-standalone-frontend:latest"
sh "docker push registry.dev.noctuai.com/nct/nct-standalone-frontend:latest"
                }
            }
        }

         stage('Docker build and publish prod') {
            when {
                expression { env.BRANCH_NAME == 'main' && commiter != 'nct-jenkins' }
            }
            environment {
                JENKINS_NEXUS_CREDS = credentials('jenkins')
            }
            steps {
                script {

sh "docker run --rm --privileged multiarch/qemu-user-static --reset -p yes"
sh "docker buildx inspect --bootstrap"
sh 'echo $JENKINS_NEXUS_CREDS_PSW | docker login -u $JENKINS_NEXUS_CREDS_USR --password-stdin registry.noctuai.com'
sh "docker buildx build -t registry.noctuai.com/nct/nct-standalone-frontend:\$(npm pkg get version --workspaces=false | tr -d '\"') --push ."
sh "docker pull registry.noctuai.com/nct/nct-standalone-frontend:\$(npm pkg get version --workspaces=false | tr -d '\"')"
sh "docker tag registry.noctuai.com/nct/nct-standalone-frontend:\$(npm pkg get version --workspaces=false | tr -d '\"') registry.noctuai.com/nct/nct-standalone-frontend:latest"
sh "docker push registry.noctuai.com/nct/nct-standalone-frontend:latest"
                }
            }
        }

        stage('publish tags dev') {
            when {
                expression { env.BRANCH_NAME == 'develop' && commiter != 'nct-jenkins'}
            }
            steps {
                script {
                    withCredentials([gitUsernamePassword(credentialsId: 'jenkins-bitbucket-user', gitToolName: 'git-tool')]) {
                        sh """
                        git checkout ${BRANCH_NAME}              
                        git tag -a \$(npm pkg get version --workspaces=false | tr -d '\"')-dev -m "Jenkins Approved" 
                        git push --follow-tags
"""
                    }
                }
            }
        }

         stage('publish tags prod') {
            when {
                expression { env.BRANCH_NAME == 'main' && commiter != 'nct-jenkins'}
            }
            steps {
                script {
                    withCredentials([gitUsernamePassword(credentialsId: 'jenkins-bitbucket-user', gitToolName: 'git-tool')]) {
                        sh """
                        git checkout ${BRANCH_NAME}              
                        git tag -a \$(npm pkg get version --workspaces=false | tr -d '\"') -m "Jenkins Approved" 
                        git push --follow-tags
"""
                    }
                }
            }
        }
    }
    post {
        always { 
            cleanWs(deleteDirs: true, disableDeferredWipeout: true)
        }
        success {
            slackSend(color: "good", message: "✓ [ ${env.JOB_NAME} ] z branchem [ ${env.BRANCH_NAME} ].")
        }
        failure {
            slackSend(color: "danger", message: "↯ [ ${env.JOB_NAME} ] z branchem [ ${env.BRANCH_NAME} ].")
        }
    }
}
