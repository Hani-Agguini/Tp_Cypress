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
                }

                // stage('clean allure results'){
                    
                //     steps{
                //         sh '''
                //             echo "Suppression du cache Allure..."
                //             rm -rf allure-results
                //             mkdir -p allure-results
                //             echo "Dossier allure-results nettoyé avec succès"
                //         '''
                //     }
                // }
        
                stage('run user test'){
                    steps{  
                        script{
     
                            sh"npx cypress run"
                                
                        }
                        script{
     
                            sh"allure generate allure-results --clean "
                                
                        }
                    }
                }
            }
        }
    }

}