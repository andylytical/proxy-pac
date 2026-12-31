/* See also: */
/* Info:    http://findproxyforurl.com/example-pac-file/ */
/* Testing: https://thorsenlabs.com/pac */
function FindProxyForURL(url, host) {
 
  /* SAMPLES */
  /* return url;  //useful for troubleshooting */
  /* return host; //useful for troubleshooting */
  /* if ( shExpMatch( host, "(vsphere|netdot).ncsa.illinois.edu" ) ) */
  /* if ( shExpMatch( url, "*192.168*") ) */

  /* Local proxy ports */
  var proxy_5701 = "SOCKS5 127.0.0.1:5701";
  var proxy_5703 = "SOCKS5 127.0.0.1:5703";

  if (
    shExpMatch( host, "*.ncsa.illinois.edu" )
    ||
    shExpMatch( host, "*.internal.ncsa.edu" )
    ||
    shExpMatch( url, "141.142*" )
    ||
    shExpMatch( url, "172.24*" )
  )
    return proxy_5701;

  /* No match */
  return "DIRECT";
}
