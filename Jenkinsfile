pipeline{
    agent any

    stages{
        stage('global stage'){
            agent{
                docker{
                    image 'cypress/included:latest'
                    args '-u root --entrypoint='
                }
            }
            stages{
                stage('install deps'){
                    steps {
                        sh 'npm ci'
                        sh 'npm install --save-dev allure-commandline'
                    }
                }

                stage('clean allure results') {
                    steps {
                        sh '''
                            echo "Suppression des anciens résultats Allure..."
                            rm -rf allure-results
                            mkdir -p allure-results
                            rm -rf allure-report
                        '''
                    }
                }

                stage('install Java') {
                    steps {
                        sh '''
                            apt-get update
                            apt-get install -y default-jre-headless libatomic1

                            java -version
                            ldconfig -p | grep libatomic
                        '''
                    }
                }

                stage('run user test') {
                    steps {
                        sh 'npx cypress run'
                    }
                }

                stage('generate allure report') {
                    steps {
                        sh '''
                        export JAVA_HOME=$(dirname $(dirname $(readlink -f $(which java))))
                        export PATH=$JAVA_HOME/bin:$PATH

                                java -version

                                npx allure generate allure-results --clean -o allure-report
                            '''
                    }

                    }
            }

            post {
                always {
                    archiveArtifacts artifacts: 'allure-report/**, cypress/reports/**, cypress/videos/**, cypress/screenshots/**',
                                     allowEmptyArchive: true
                    publishHTML(target: [
                        reportDir: 'allure-report',
                        reportFiles: 'index.html',
                        reportName: 'Allure Report',
                        keepAll: true,
                        alwaysLinkToLastBuild: true,
                        allowMissing: false
                    ])
                }
            }
        }
    }
}