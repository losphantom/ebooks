// ============================================================
//  PAC 文件：指定域名走代理，其余直连
//  保存为 UTF-8（无 BOM）编码，扩展名 .pac
// ============================================================

// ---------- 代理服务器配置（按需修改） ----------
var PROXY = "SOCKS5 127.0.0.1:1080";   // 你的 HTTP/HTTPS 代理地址
var DIRECT = "DIRECT";

// 代理不可用时回退直连；若想让代理失败即断网，改成 PROXY
var PROXY_RESULT = PROXY + "; " + DIRECT;

// ---------- 需要走代理的域名规则（支持 * 和 ? 通配） ----------
var proxyPatterns = [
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
    "gigafiles.apple.com",
    "*.quark.*",      // 如 pan.quark.cn、a.b.quark.com
    "*.icloud*.*",     // 如 www.icloud.com、p01.icloud.com.cn
    "icloud.*"        // 如 icloud.com、icloud.com.cn
];

// ---------- 主函数 ----------
function FindProxyForURL(url, host) {
    // 兼容个别实现中 host 带端口的情况，并统一小写
    host = host.replace(/:\d+$/, "").toLowerCase();

    for (var i = 0; i < proxyPatterns.length; i++) {
        if (shExpMatch(host, proxyPatterns[i])) {
            return PROXY_RESULT;
        }
    }

    return DIRECT;
}
