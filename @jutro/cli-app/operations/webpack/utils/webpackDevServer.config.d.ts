export default function webpackDevServerConfig(proxy: any, allowedHost: any): {
    server?: string | undefined;
    allowedHosts: string | any[];
    headers: {
        'Access-Control-Allow-Origin': string;
        'Access-Control-Allow-Methods': string;
        'Access-Control-Allow-Headers': string;
    };
    compress: boolean;
    static: {
        directory: string;
        publicPath: string[];
        watch: {
            ignored: RegExp;
        };
    };
    client: {
        webSocketURL: {
            hostname: string | undefined;
            pathname: string | undefined;
            port: string | undefined;
        };
        overlay: boolean;
    };
    devMiddleware: {
        publicPath: string;
    };
    host: string;
    historyApiFallback: {
        disableDotRule: boolean;
        index: string;
    };
    proxy: any;
    setupMiddlewares(middlewares: any, devServer: any): any;
};
