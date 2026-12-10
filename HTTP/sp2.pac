// ==========================================
// 1. 在这里快速添加或删除规则（每行一条字符串）
// ==========================================
var PROXY_PATTERNS = [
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

// ==========================================
// 2. 匹配引擎（一般无需修改）
// ==========================================
function normalizeHost(host) {
  if (!host) return "";
  var h = host.toLowerCase().trim();
  var colonIdx = h.indexOf(":");
  if (colonIdx !== -1) {
    h = h.substring(0, colonIdx);
  }
  // 去掉末尾可能存在的点
  if (h.length > 0 && h.charAt(h.length - 1) === ".") {
    h = h.substring(0, h.length - 1);
  }
  return h;
}

// 将简单通配符 pattern 转为正则：
// - 支持 "*." 前缀（匹配根域名或任意多级子域名）
// - 支持中间或结尾的 "*"（匹配单级标签或非空域名段）
function patternToRegExp(pattern) {
  var p = pattern.toLowerCase().trim();
  // 转义正则特殊字符，但保留 *
  var escaped = p.replace(/[.+?^${}()|[\]\\]/g, "\\$&");

  // 处理形如 *.quark.* 或 *.icloud.* 的模式：
  // 开头 "*." 表示至少有一级子域（如 a. 或 a.b.），末尾 ".*" 表示任意后缀（如 .com、.com.cn、.cn）
  if (escaped.indexOf("\\*\\.") === 0 && escaped.lastIndexOf("\\.\\*") === escaped.length - 4 && escaped.length > 8) {
    var middle = escaped.substring(3, escaped.length - 4);
    return new RegExp("^.+\\." + middle + "\\.[^.]+$");
  }

  // 处理形如 icloud.* 的模式：匹配目标标签 + 任意后缀（包含 icloud.com、xx.icloud.com 等）
  if (escaped.indexOf("\\*\\.") !== 0 && escaped.lastIndexOf("\\.\\*") === escaped.length - 4 && escaped.length > 4) {
    var baseLabel = escaped.substring(0, escaped.length - 4);
    return new RegExp("(^|\\.)" + baseLabel + "\\.[^.]+$");
  }

  // 处理形如 *.example.com 的模式：匹配 example.com 本身或任意子域名
  if (escaped.indexOf("\\*\\.") === 0) {
    var domain = escaped.substring(3);
    return new RegExp("(^|\\.)" + domain + "$");
  }

  // 通用 * 通配符转换（* 匹配不含点的单段字符）
  var regexStr = "^" + escaped.replace(/\\\*/g, "[^.]+") + "$";
  return new RegExp(regexStr);
}

function compilePatterns(patterns) {
  var compiled = [];
  for (var i = 0; i < patterns.length; i++) {
    var item = patterns[i];
    if (typeof item === "string" && item.trim() !== "") {
      compiled.push(patternToRegExp(item));
    }
  }
  return compiled;
}

var COMPILED_DIRECT = compilePatterns(DIRECT_PATTERNS);
var COMPILED_PROXY = compilePatterns(PROXY_PATTERNS);

function matchAny(host, compiledList) {
  if (!host) return false;
  for (var i = 0; i < compiledList.length; i++) {
    if (compiledList[i].test(host)) {
      return true;
    }
  }
  return false;
}

function FindProxyForURL(url, host) {
  var cleanHost = normalizeHost(host);
  if (!cleanHost) {
    return DIRECT_CONN;
  }

  if (matchAny(cleanHost, COMPILED_DIRECT)) {
    return DIRECT_CONN;
  }

  if (matchAny(cleanHost, COMPILED_PROXY)) {
    return PROXY_SERVER;
  }

  return DIRECT_CONN;
}
