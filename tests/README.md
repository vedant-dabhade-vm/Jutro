# jutro-tests

Table of Contents

=================

-   [jutro-tests](#jutro-tests)
    -   [Project purpose](#project-purpose)
    -   [Project structure](#project-structure)
        -   [Best practice](#best-practice)
    -   [Configuration](#configuration)
    -   [Running the tests](#running-the-tests)
        -   [Run E2E tests ](#run-e2e-tests)
    -   [Testing tools](#testing-tools)

## Project purpose

Provide easy and unified way for e2e UI testing

## Project structure

-   tests/e2e - location for Test
-   tests/e2e/pageobjects - page object model classes
-   tests/e2e/utils - reusable helpers that can be used across tests

### Best practice

1. Create Page Object Model class which describe a page or component of page that can be reused across multiple tests, for example the [Settings Page](./e2e/pageobjects/SettingsPage.ts)
2. 
3. Put tests into tests/e2e/<feature>.test.ts file for example [Settings.test.ts](./e2e/Settings.test.ts)


## Configuration

1. To configure execution host:

   -   There is .env file in jutro-app root folder where you can provide url for running app to test.
       By default, it is DEPLOY_URL=localhost:3000

       ```bash
       export DEPLOY_URL='https://localhost:3000'
       ```
       
2. To configure authentication credentials, if required, set these environment variables
 
   - `E2E_AUTH_ENABLE` to true
   - `E2E_AUTH_USERNAME` & `E2E_AUTH_PASSWORD` to a user with permission to the application

## Running the tests

### Run E2E tests 

    ```bash
    npm run e2e-tests
    ```

## Testing tools

-   [Testcafe](https://github.com/DevExpress/testcafe) - Web Testing Framework. A tool for E2E testing based on NodeJS that is fairly easy to setup and use that supports both JavaScript and TypeScript.
