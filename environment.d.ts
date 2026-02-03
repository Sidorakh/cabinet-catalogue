declare global {
    namespace NodeJS {
        interface ProcessEnv {
            PORT: string;
            USER_POOL_ID: string;
            ENVIRONMENT:'DEV'|'PROD';
            MYSQL_HOST: string;
            MYSQL_USERNAME: string;
            MYSQL_PASSWORD: string;
            MYSQL_DATABASE: string;
        }
    }

}



export {};