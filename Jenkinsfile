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
                    steps{
                        sh 'npm ci'
                    }
                    steps{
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

                stage('run user test') {
                    steps {
                        sh 'npx cypress run'
                    }
                }

                stage('generate allure report') {
                    steps {
                        sh 'npx allure generate allure-results --clean -o allure-report'
                    }
                }
            }

            post {
                always {
                    archiveArtifacts artifacts: 'allure-report/**, cypress/reports/**, cypress/videos/**, cypress/screenshots/**',
                                     allowEmptyArchive: true
                }
            }
        }
    }
}