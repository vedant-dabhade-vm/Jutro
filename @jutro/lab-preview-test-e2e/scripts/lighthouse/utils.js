const { existsSync } = require('fs');
const { resolve } = require('path');
const { promises } = require('fs');
const { spawn } = require('child_process');
const {
    pipe,
    get,
    getOr,
    last,
    split,
    identity,
    mergeWith,
    merge,
    isPlainObject,
} = require('lodash/fp');

const { writeFile } = promises;

const getLhRcFilename = () => '.lighthouserc.json';

const pipePromises =
    (...fns) =>
    input =>
        fns.reduce((acc, fn) => acc.then(fn), Promise.resolve(input));

const resolveAppPath = (...path) => resolve(process.cwd(), ...path);

const getReportPath = config =>
    getOr('./', 'lighthouseConfig.upload.outputDir', config);

const resolveToolPath = (...path) => resolve(__dirname, ...path);

const optionalUpdate = (condition, fn) => (condition ? fn : identity);

const normalizeUrl = (baseUrl, ...paths) =>
    paths.reduce((acc, path) => {
        if (acc.endsWith('/') && path.startsWith('/')) {
            return acc.concat(path.slice(1));
        }

        if (!acc.endsWith('/') && !path.startsWith('/')) {
            return acc.concat('/').concat(path);
        }

        return acc.concat(path);
    }, baseUrl);

// adding last line when writing a new file based on our prettier requirements
// for other styling requirements the file might be styled manually
// e.g more than 2 spaces indentation or ends with empty line
const adjustLastLine = str => (str.endsWith('\n') ? str : str.concat('\n'));

const writeToFile = (path, data) =>
    writeFile(path, adjustLastLine(JSON.stringify(data, null, 2)));

const getBaseEnvVar = pipe(split('.'), last, get);

const parseBaseUrl = url =>
    url.match(/^process.env.*/) ? getBaseEnvVar(url)(process.env) : url;

const getConfigPath = configPath => configPath ?? getLhRcFilename();

const getExtendedConfig = extensionPath =>
    require(resolveAppPath(extensionPath));

const getBaseConfig = configPath =>
    require(resolveAppPath(getConfigPath(configPath)));

const mergeConfigItems = (value, srcValue) => {
    if (Array.isArray(value)) {
        return value.concat(srcValue);
    }

    if (isPlainObject(value)) {
        return merge(value, srcValue);
    }

    return value;
};

const extendConfig = config =>
    mergeWith(mergeConfigItems, config, getExtendedConfig(config.extend));

const getFullConfig = config => (config.extend ? extendConfig(config) : config);

const resolveCommand = (commandFile, filePath) => {
    const pathToCommandFile = resolve(
        process.cwd(),
        'node_modules',
        '.bin',
        commandFile
    );

    const hasPathToCommandFile = existsSync(pathToCommandFile);

    const resolvedFilename = hasPathToCommandFile
        ? pathToCommandFile
        : require.resolve(filePath);

    const command = `node ${resolvedFilename}`;

    if (!command) {
        throw new Error(
            `Unable to find ${command}, please make sure you have it installed.`
        );
    }

    return command;
};

const runCommand = ({
    command,
    /**
     * Hook to parse stderr to decide about exit error
     */
    onStderr,
}) =>
    new Promise((resolvePromise, rejectPromise) => {
        const [cmd, ...args] = command.split(' ');

        try {
            let exitWithSuccess = false;

            const res = spawn(cmd, args, {
                stdio: 'pipe',
                shell: true,
            });

            res.stdout.on('data', data => {
                process.stdout.write(data);
            });

            res.stderr.on('data', data => {
                process.stderr.write(data);

                if (onStderr?.(data).exitWithSuccess) {
                    exitWithSuccess = true;
                }
            });

            res.on('exit', code => {
                if (exitWithSuccess) {
                    return resolvePromise();
                }

                if (code !== 0) {
                    return rejectPromise(
                        new Error(
                            `Command ${command} failed with exit code ${code}`
                        )
                    );
                }

                return resolvePromise();
            });

            res.on('error', rejectPromise);
        } catch (error) {
            rejectPromise(error);
        }
    });

module.exports = {
    pipePromises,
    resolveAppPath,
    resolveToolPath,
    optionalUpdate,
    normalizeUrl,
    writeToFile,
    parseBaseUrl,
    getLhRcFilename,
    getConfigPath,
    getReportPath,
    getExtendedConfig,
    getBaseConfig,
    getFullConfig,
    resolveCommand,
    runCommand,
};
