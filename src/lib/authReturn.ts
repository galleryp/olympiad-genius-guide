/**
 * True when this page load is the browser coming back from a sign-in provider.
 * Read once at startup, before the auth client clears the tokens from the URL.
 */
export const returnedFromProvider =
  /(^|[#&])(access_token|error_description)=/.test(window.location.hash) ||
  new URLSearchParams(window.location.search).has("code");
