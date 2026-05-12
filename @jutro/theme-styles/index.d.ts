export const themeList: {
    name: string;
}[];
export const themeNameList: string[];
export default themeList;
export namespace defaultThemeConfig {
    const name: string;
}
import { consumerThemeConfig } from "./consumer/config";
import { generalThemeConfig } from "./general/config";
export { consumerThemeConfig, generalThemeConfig };
