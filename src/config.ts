const isDev: boolean = import.meta.env.DEV;
const hostUrl = isDev ? 'http://dev.nidec.eu' : window.location.origin;
export default {
  hostUrl,
  isDev
};
