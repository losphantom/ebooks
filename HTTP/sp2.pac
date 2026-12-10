// ==========================================
// 1. 在这里快速添加或删除规则（每行一条字符串）
// ==========================================
var PROXY_PATTERNS = [
  "cvws.icloud-content.com",
  "cvws.icloud-content.com.cn",
  "cws.icloud-content.com.cn",
  "files.icloud.com",
  "files.icloud.com.cn",
  "gateway.icloud.com",
  "gateway.icloud.com.cn",
  "icloud.com",
  "icq.icloud.com",
  "share.icloud.com",
  "www.icloud.com",
  "www.icloud.com.cn",
  "aliyun*.*",
  "alipan*.*",
  "*.aliyun*.*",
  "*.alipan*.*",
  "*.quark.*",
  "*.icloud*.*",
  "icloud.*",
  "gigafiles.apple.com"
  // 示例：按需取消注释或新增
  // "*.openai.com",
  // "huggingface.co"
];

// 可选：直连例外规则（优先级高于 PROXY_PATTERNS，适合强制走本地/直连的域名）
var DIRECT_PATTERNS = [
  // "local.example.com"
];

var PROXY_SERVER = "SOCKS5 127.0.0.1:1080; DIRECT";
var DIRECT_CONN = "DIRECT";

function matchList(host, patterns) {
  for (var i = 0; i < patterns.length; i++) {
    if (shExpMatch(host, patterns[i])) {
      return true;
    }
  }
  return false;
}

function FindProxyForURL(url, host) {
  if (!host) return DIRECT_CONN;
  var cleanHost = host.toLowerCase().split(":")[0];

  if (matchList(cleanHost, DIRECT_PATTERNS)) {
    return DIRECT_CONN;
  }
  if (matchList(cleanHost, PROXY_PATTERNS)) {
    return PROXY_SERVER;
  }
  return DIRECT_CONN;
}
