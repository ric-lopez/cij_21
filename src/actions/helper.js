export const getApiUrl = () => {
    if (location.hostname.indexOf('consultainfantilyjuvenil') > -1) {
        const url = location.hostname.indexOf('www.') > 0 ? location.hostname : location.hostname.replace('www.','');
        return `api.${url}`;
    } else {
        return `${location.hostname}/api`;
    }
}