export interface Settings {
    /**
     * [字幕] 主语言（源语言）字幕位置
     *
     * 主语言（源语言）字幕的显示位置。
     *
     * @remarks
     *
     * Possible values:
     * - `'Forward'` - 上面（第一行）
     * - `'Reverse'` - 下面（第二行）
     *
     * @defaultValue "Reverse"
     */
    Position?: 'Forward' | 'Reverse';
    /**
     * [翻译器] 只显示翻译字幕
     *
     * 是否仅显示翻译后字幕，不显示源语言字幕。
     *
     * @defaultValue false
     */
    ShowOnly?: boolean;
    /**
     * [储存] 配置类型
     *
     * 默认优先使用设置面板或 BoxJS 保存的配置，其次使用插件配置，最后使用脚本默认配置。
     *
     * @remarks
     *
     * Possible values:
     * - `'Argument'` - 插件配置优先
     * - `'PersistentStore'` - 持久化存储优先
     * - `'database'` - 仅使用默认配置
     *
     * @defaultValue "PersistentStore"
     */
    Storage?: 'Argument' | 'PersistentStore' | 'database';
    /**
     * [调试] 日志等级
     *
     * 选择脚本日志的输出等级，低于所选等级的日志将全部输出。
     *
     * @remarks
     *
     * Possible values:
     * - `'OFF'` - 🔴 关闭
     * - `'ERROR'` - ❌ 错误
     * - `'WARN'` - ⚠️ 警告
     * - `'INFO'` - ℹ️ 信息
     * - `'DEBUG'` - 🅱️ 调试
     * - `'ALL'` - 全部
     *
     * @defaultValue "WARN"
     */
    LogLevel?: 'OFF' | 'ERROR' | 'WARN' | 'INFO' | 'DEBUG' | 'ALL';
    /**
     * [字幕] 启用类型
     *
     * 请选择要添加的字幕选项，如果为标准播放器，则会在字幕选项中新增勾选字幕选项
     *
     * @remarks
     *
     * Possible values:
     * - `'Official'` - 官方字幕（合成器）
     * - `'Translate'` - 翻译字幕（翻译器）
     * - `'External'` - 外挂字幕（合成器）
     *
     * @defaultValue ["Official","Translate"]
     */
    Types?: ('Official' | 'Translate' | 'External')[];
    /**
     * [字幕] 主语言（源语言）
     *
     * 当“主语言”字幕存在时，将生成“主语言/副语言（翻译）”与“主语言（外挂）”的字幕或字幕选项。
     *
     * @remarks
     *
     * Possible values:
     * - `'AUTO'` - 自动 - Automatic
     * - `'ZH'` - 中文（自动）
     * - `'ZH-HANS'` - 中文（简体）
     * - `'ZH-HK'` - 中文（香港）
     * - `'ZH-HANT'` - 中文（繁体）
     * - `'EN'` - English - 英语（自动）
     * - `'ES'` - Español - 西班牙语（自动）
     * - `'JA'` - 日本語 - 日语
     * - `'KO'` - 한국어 - 韩语
     * - `'DE'` - Deutsch - 德语
     * - `'FR'` - Français - 法语
     * - `'TR'` - Türkçe - 土耳其语
     * - `'KM'` - ភាសាខ្មែរ - 高棉语
     * - `'AR'` - العربية - 阿拉伯语
     * - `'ID'` - Bahasa Indonesia - 印度尼西亚语
     * - `'EN-US'` - 英语（美国）
     * - `'EN-US SDH'` - 英语（美国）[CC]
     * - `'ES-ES'` - Español - 西班牙语
     * - `'ES-ES SDH'` - 西班牙语[CC]
     * - `'ES-419'` - 西班牙语（拉丁美洲）
     * - `'ES-419 SDH'` - 西班牙语（拉丁美洲）[CC]
     *
     * @defaultValue "AUTO"
     */
    /**
     * [字幕] 副语言（目标语言）
     *
     * 当“副语言”字幕存在时，将生成“副语言/主语言（官方）”的字幕或字幕选项。
     *
     * @remarks
     *
     * Possible values:
     * - `'ZH'` - 中文（自动）
     * - `'ZH-HANS'` - 中文（简体）
     * - `'ZH-HK'` - 中文（香港）
     * - `'ZH-HANT'` - 中文（繁体）
     * - `'EN'` - English - 英语（自动）
     * - `'EN-US'` - 英语（美国）
     * - `'ES'` - Español - 西班牙语（自动）
     * - `'ES-ES'` - Español - 西班牙语
     * - `'ES-419'` - 西班牙语（拉丁美洲）
     * - `'JA'` - 日本語 - 日语
     * - `'KO'` - 한국어 - 韩语
     * - `'DE'` - Deutsch - 德语
     * - `'FR'` - Français - 法语
     * - `'TR'` - Türkçe - 土耳其语
     * - `'KM'` - ភាសាខ្មែរ - 高棉语
     * - `'AR'` - العربية - 阿拉伯语
     * - `'ID'` - Bahasa Indonesia - 印度尼西亚语
     * - `'EN-US SDH'` - 英语（美国）[CC]
     * - `'ES-ES SDH'` - 西班牙语[CC]
     * - `'ES-419 SDH'` - 西班牙语（拉丁美洲）[CC]
     *
     * @defaultValue "ZH"
     */
    Languages?: ('AUTO' | 'ZH' | 'ZH-HANS' | 'ZH-HK' | 'ZH-HANT' | 'EN' | 'ES' | 'JA' | 'KO' | 'DE' | 'FR' | 'TR' | 'KM' | 'AR' | 'ID' | 'EN-US' | 'EN-US SDH' | 'ES-ES' | 'ES-ES SDH' | 'ES-419' | 'ES-419 SDH' | 'ZH' | 'ZH-HANS' | 'ZH-HK' | 'ZH-HANT' | 'EN' | 'EN-US' | 'ES' | 'ES-ES' | 'ES-419' | 'JA' | 'KO' | 'DE' | 'FR' | 'TR' | 'KM' | 'AR' | 'ID' | 'EN-US SDH' | 'ES-ES SDH' | 'ES-419 SDH')[];
    /**
     * 服务商API
     *
     * 请选择字幕翻译功能所使用的翻译API
     *
     * @remarks
     *
     * Possible values:
     * - `'Baidu'` - 百度翻译
     * - `'BaiduFanyi'` - 百度 翻译开放平台（需填写API）
     * - `'Youdao'` - 有道翻译
     * - `'YoudaoAI'` - 有道智云 AI开放平台（需填写API）
     * - `'Google'` - Google Translate
     * - `'GoogleCloud'` - Google Cloud Translate（需填写API）
     * - `'Bing'` - Microsoft Bing
     * - `'Microsoft'` - Microsoft Translator（需填写API）
     * - `'DeepL'` - DeepL API（需填写API）
     * - `'DeepLX'` - DeepL X（需填写API）
     *
     * @defaultValue "Google"
     */
    Vendor?: 'Baidu' | 'BaiduFanyi' | 'Youdao' | 'YoudaoAI' | 'Google' | 'GoogleCloud' | 'Bing' | 'Microsoft' | 'DeepL' | 'DeepLX';
    /**
     * 播放记录缓存数量
     *
     * 此选项决定同网关、同平台、同时处理和播放的数量, 建议设置此数值不小于播放设备数，最大可用值为50
     *
     * @defaultValue 20
     */
    CacheSize?: number;
    /**
     * [合成器] 时间偏移量
     *
     * 单位：毫秒(ms)，正负整数，不懂就别动
     *
     * @defaultValue 0
     */
    Offset?: number;
    /**
     * [合成器] 时间戳公差
     *
     * 单位：毫秒(ms)，正整数，字幕时间戳匹配时容许的误差范围，不懂就别动
     *
     * @defaultValue 1000
     */
    Tolerance?: number;
    /**
     * [翻译器] 翻译方式
     *
     * 翻译器工作方式，不懂就别动
     *
     * @remarks
     *
     * Possible values:
     * - `'Part'` - 逐段翻译（每50~128句文本合并发送一次翻译请求，对请求次数或频率限制型API友好）
     * - `'Row'` - 逐句翻译（每句文本都发送一次翻译请求，不限量API可选，但会导致翻译缺乏上下文语境）
     *
     * @defaultValue "Part"
     */
    Method?: 'Part' | 'Row';
    /**
     * [翻译器] 重试次数
     *
     * 单位：次，正整数
     *
     * @defaultValue "3"
     */
    Times?: number | `${number}`;
    /**
     * [翻译器] 重试间隔时长
     *
     * 单位：毫秒(ms)，正整数
     *
     * @defaultValue "500"
     */
    Interval?: number | `${number}`;
    /**
     * [翻译器] 重试间隔时长递增
     *
     * 例如，第一次重试间隔时长1000ms，第二次重试间隔时长2000ms，第三次重试间隔时长4000ms，以此类推
     *
     * @defaultValue true
     */
    Exponential?: boolean;
    /**
     * [外部字幕] 服务商API
     *
     * 请选择外部字幕功能所使用的服务商API
     *
     * @remarks
     *
     * Possible values:
     * - `'URL'` - URL - 网页地址
     *
     * @defaultValue "URL"
     */
    SubVendor?: 'URL';
    /**
     * [歌词] 服务商API
     *
     * 请选择外部字幕功能所使用的服务商API
     *
     * @remarks
     *
     * Possible values:
     * - `'NeteaseMusic'` - 网易云音乐（官方）
     * - `'QQMusic'` - QQ音乐（官方）
     * - `'NeteaseMusicNodeJS'` - 网易云音乐 NodeJS API
     *
     * @defaultValue "NeteaseMusic"
     */
    LrcVendor?: 'NeteaseMusic' | 'QQMusic' | 'NeteaseMusicNodeJS';
    GoogleCloud?: {
    /**
         * [Google Cloud] Translation API 版本
         *
         * 选择版本
         *
         * @remarks
         *
         * Possible values:
         * - `'v2'` - V2版
         * - `'v3'` - V3版
         *
         * @defaultValue "v2"
         */
        Version?: 'v2' | 'v3';
    /**
         * [Google Cloud] Translation API 认证方式
         *
         * 认证方式二选一
         *
         * @remarks
         *
         * Possible values:
         * - `'Key'` - 密钥
         * - `'Token'` - 令牌（暂不支持，别选）
         *
         * @defaultValue "Key"
         */
        Mode?: 'Key' | 'Token';
    /**
         * [Google Cloud] Translation API 认证内容
         *
         * 请填写令牌(Token)或密钥(Key)，未提供时不会启用此类型字幕
         *
         * @defaultValue ""
         */
        Auth?: string;
};
    Microsoft?: {
    /**
         * [Microsoft Translator] API 版本
         *
         * 选择版本
         *
         * @remarks
         *
         * Possible values:
         * - `'Azure'` - 国际版
         * - `'AzureCN'` - 中国世纪互联版
         * - `'AzureUS'` - 美国政府版
         *
         * @defaultValue "Azure"
         */
        Version?: 'Azure' | 'AzureCN' | 'AzureUS';
    /**
         * [Microsoft Translator] 认证方式
         *
         * 认证方式二选一
         *
         * @remarks
         *
         * Possible values:
         * - `'Token'` - 令牌 (Edge Translator)
         * - `'Key'` - 密钥 (Microsoft Azure)
         *
         * @defaultValue "Token"
         */
        Mode?: 'Token' | 'Key';
    /**
         * [Microsoft Translator] Azure 区域代码 (Key/密钥模式必须)
         *
         * 如果开通Microsoft Azure Translator时没有选择全球global，则需要填写开通的地区代码，如chinanorth, chinaeast2等
         *
         * @defaultValue "global"
         */
        Region?: string;
    /**
         * [Microsoft Translator] 认证内容
         *
         * 请填写令牌(Token)或密钥(Key)，未提供时不会启用此类型字幕
         *
         * @defaultValue ""
         */
        Auth?: string;
};
    DeepL?: {
    /**
         * [DeepL] API 版本
         *
         * 选择版本
         *
         * @remarks
         *
         * Possible values:
         * - `'Free'` - Free
         * - `'Pro'` - Pro
         *
         * @defaultValue "Free"
         */
        Version?: 'Free' | 'Pro';
    /**
         * [DeepL] API 认证内容
         *
         * 请填写令牌(Token)或密钥(Key)，未提供时不会启用此类型字幕
         *
         * @defaultValue ""
         */
        Auth?: string;
};
    DeepLX?: {
    /**
         * [DeepL X] API 终结点
         *
         * 未提供时不会启用此类型字幕
         *
         * @defaultValue ""
         */
        Endpoint?: string;
    /**
         * [DeepL X] API 认证内容
         *
         * 请填写令牌(Token)或密钥(Key)，没有设置密钥时，请留空
         *
         * @defaultValue ""
         */
        Auth?: string;
};
    NeteaseMusic?: {
    /**
         * [网易云音乐] 手机号码
         *
         * 请填写您的网易云音乐账号手机号，未提供时不会启用功能
         *
         * @defaultValue ""
         */
        PhoneNumber?: string;
    /**
         * [网易云音乐] 密码
         *
         * 请填写您的网易云音乐账号密码，未提供时不会启用此功能
         *
         * @defaultValue ""
         */
        Password?: string;
};
    /**
     * [外部字幕] 字幕文件 URL
     *
     * 外挂字幕文件的完整 HTTP(S) 地址；启用外挂字幕时使用。
     *
     * @defaultValue ""
     */
    URL?: string;
}
