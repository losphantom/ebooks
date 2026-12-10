// PAC 文件：匹配 *.quark.*、*.icloud.*、icloud.* 走代理，其余直连
var PROXY_SERVER = "SOCKS5 127.0.0.1:7890; PROXY 127.0.0.1:7890; DIRECT";
var DIRECT_CONN = "DIRECT";

function hasExactLabel(host, targetLabel) {
  if (!host || !targetLabel) return false;
  var labels = host.toLowerCase().split(".");
  for (var i = 0; i < labels.length; i++) {
    if (labels[i] === targetLabel) {
      return true;
    }
  }
  return false;
}

function isWildcardMiddleLabel(host, targetLabel) {
  if (!host || !targetLabel) return false;
  var labels = host.toLowerCase().split(".");
  // *.quark.* 至少需要“前缀标签 + quark + 后缀标签”共 3 段
  if (labels.length < 3) return false;
  for (var i = 1; i < labels.length - 1; i++) {
    if (labels[i] === targetLabel) {
      return true;
    }
  }
  return false;
}

function FindProxyForURL(url, host) {
  // 去除可能的端口号
  if (host) {
    var colonIdx = host.indexOf(":");
    if (colonIdx !== -1) {
      host = host.substring(0, colonIdx);
    }
  }

  // 1. *.quark.*
  if (isWildcardMiddleLabel(host, "quark")) {
    return PROXY_SERVER;
  }

  // 2. *.icloud.* 和 icloud.*（包含 icloud.com、xx.icloud.com、a.icloud.b 等）
  if (hasExactLabel(host, "icloud")) {
    return PROXY_SERVER;
  }

  return DIRECT_CONN;
}