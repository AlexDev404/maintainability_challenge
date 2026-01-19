/**
 * Browser and System Detection Script
 * Detects browser type, version, OS, and handles resource loading errors
 */

// Prevent page from being loaded in an iframe
if (top !== self) {
    top.location.href = self.location.href;
}

// Allow running on localhost or arcai.com domains
const isLocalhost = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
const isArcaiDomain = window.location.hostname.toLowerCase() === 'arcai.com';
const isWwwArcaiDomain = window.location.hostname.toLowerCase() === 'www.arcai.com';

// Global flag for domain validation (used elsewhere in the application)
let domainCheckFailed = false;
if (!isArcaiDomain && !isWwwArcaiDomain && !isLocalhost) {
    domainCheckFailed = true;
}

/**
 * Get Chrome browser version
 * @returns {number|boolean} Chrome version number or false if not Chrome
 */
function getChromeVersion() {
    const match = navigator.userAgent.match(/Chrom(e|ium)\/([0-9]+)\./);
    return match ? parseInt(match[2], 10) : false;
}

/**
 * Browser and System Detection Module
 * Populates window.jscd with browser and system information
 */
(function(window) {
    // Screen resolution detection
    let screenResolution = '';
    if (screen.width && screen.height) {
        const width = screen.width;
        const height = screen.height;
        screenResolution = width + ' x ' + height;
    }

    // Get browser information from navigator
    const appVersion = navigator.appVersion;
    const userAgent = navigator.userAgent;
    let browserName = navigator.appName;
    let fullVersion = '' + parseFloat(navigator.appVersion);
    let majorVersion = parseInt(navigator.appVersion, 10);
    
    let nameOffset, verOffset, ix;

    // Browser detection logic
    // Opera
    if ((verOffset = userAgent.indexOf('Opera')) !== -1) {
        browserName = 'Opera';
        fullVersion = userAgent.substring(verOffset + 6);
        if ((verOffset = userAgent.indexOf('Version')) !== -1) {
            fullVersion = userAgent.substring(verOffset + 8);
        }
    }
    // Opera (OPR)
    else if ((verOffset = userAgent.indexOf('OPR')) !== -1) {
        browserName = 'Opera';
        fullVersion = userAgent.substring(verOffset + 4);
    }
    // Microsoft Edge
    else if ((verOffset = userAgent.indexOf('Edge')) !== -1) {
        browserName = 'Microsoft Edge';
        fullVersion = userAgent.substring(verOffset + 5);
    }
    // MSIE
    else if ((verOffset = userAgent.indexOf('MSIE')) !== -1) {
        browserName = 'Microsoft Internet Explorer';
        fullVersion = userAgent.substring(verOffset + 5);
    }
    // Chrome
    else if ((verOffset = userAgent.indexOf('Chrome')) !== -1) {
        browserName = 'Chrome';
        fullVersion = userAgent.substring(verOffset + 7);
    }
    // Safari
    else if ((verOffset = userAgent.indexOf('Safari')) !== -1) {
        browserName = 'Safari';
        fullVersion = userAgent.substring(verOffset + 7);
        if ((verOffset = userAgent.indexOf('Version')) !== -1) {
            fullVersion = userAgent.substring(verOffset + 8);
        }
    }
    // Firefox
    else if ((verOffset = userAgent.indexOf('Firefox')) !== -1) {
        browserName = 'Firefox';
        fullVersion = userAgent.substring(verOffset + 8);
    }
    // Internet Explorer 11
    else if (userAgent.indexOf('Trident/') !== -1) {
        browserName = 'Microsoft Internet Explorer';
        fullVersion = userAgent.substring(userAgent.indexOf('rv:') + 3);
    }
    // Other browsers
    else if ((nameOffset = userAgent.lastIndexOf(' ') + 1) < (verOffset = userAgent.lastIndexOf('/'))) {
        browserName = userAgent.substring(nameOffset, verOffset);
        fullVersion = userAgent.substring(verOffset + 1);
        if (browserName.toLowerCase() === browserName.toUpperCase()) {
            browserName = navigator.appName;
        }
    }

    // Trim version string
    if ((ix = fullVersion.indexOf(';')) !== -1) {
        fullVersion = fullVersion.substring(0, ix);
    }
    if ((ix = fullVersion.indexOf(' ')) !== -1) {
        fullVersion = fullVersion.substring(0, ix);
    }
    if ((ix = fullVersion.indexOf(')')) !== -1) {
        fullVersion = fullVersion.substring(0, ix);
    }

    majorVersion = parseInt('' + fullVersion, 10);
    if (isNaN(majorVersion)) {
        fullVersion = '' + parseFloat(navigator.appVersion);
        majorVersion = parseInt(navigator.appVersion, 10);
    }

    // Mobile detection
    const isMobile = /Mobile|mini|Fennec|Android|iP(ad|od|hone)/.test(appVersion);

    // Cookie support detection
    let cookiesEnabled = navigator.cookieEnabled ? true : false;
    if (typeof navigator.cookieEnabled === 'undefined' && !cookiesEnabled) {
        document.cookie = 'testcookie';
        cookiesEnabled = document.cookie.indexOf('testcookie') !== -1 ? true : false;
    }

    // Operating System detection
    let osName = '-';
    const osData = [
        { name: 'Windows 10', pattern: /(Windows 10.0|Windows NT 10.0)/ },
        { name: 'Windows 8.1', pattern: /(Windows 8.1|Windows NT 6.3)/ },
        { name: 'Windows 8', pattern: /(Windows 8|Windows NT 6.2)/ },
        { name: 'Windows 7', pattern: /(Windows 7|Windows NT 6.1)/ },
        { name: 'Windows Vista', pattern: /Windows NT 6.0/ },
        { name: 'Windows Server 2003', pattern: /Windows NT 5.2/ },
        { name: 'Windows XP', pattern: /(Windows NT 5.1|Windows XP)/ },
        { name: 'Windows 2000', pattern: /(Windows NT 5.0|Windows 2000)/ },
        { name: 'Windows ME', pattern: /(Win 9x 4.90|Windows ME)/ },
        { name: 'Windows 98', pattern: /(Windows 98|Win98)/ },
        { name: 'Windows 95', pattern: /(Windows 95|Win95|Windows_95)/ },
        { name: 'Windows NT 4.0', pattern: /(Windows NT 4.0|WinNT4.0|WinNT|Windows NT)/ },
        { name: 'Windows CE', pattern: /Windows CE/ },
        { name: 'Windows 3.11', pattern: /Win16/ },
        { name: 'Android', pattern: /Android/ },
        { name: 'Open BSD', pattern: /OpenBSD/ },
        { name: 'Sun OS', pattern: /SunOS/ },
        { name: 'Linux', pattern: /(Linux|X11)/ },
        { name: 'iOS', pattern: /(iPhone|iPad|iPod)/ },
        { name: 'Mac OS X', pattern: /Mac OS X/ },
        { name: 'Mac OS', pattern: /(MacPPC|MacIntel|Mac_PowerPC|Macintosh)/ },
        { name: 'QNX', pattern: /QNX/ },
        { name: 'UNIX', pattern: /UNIX/ },
        { name: 'BeOS', pattern: /BeOS/ },
        { name: 'OS/2', pattern: /OS\/2/ },
        { name: 'Search Bot', pattern: /(nuhk|Googlebot|Yammybot|Openbot|Slurp|MSNBot|Ask Jeeves\/Teoma|ia_archiver)/ }
    ];

    for (let i = 0; i < osData.length; i++) {
        const os = osData[i];
        if (os.pattern.test(userAgent)) {
            osName = os.name;
            break;
        }
    }

    // Extract OS version for Windows
    let osVersion = '-';
    if (/Windows/.test(osName)) {
        osVersion = /Windows (.*)/.exec(osName)[1];
        osName = 'Windows';
    }

    // Normalize OS names
    switch (osName) {
        case 'Mac OS X':
            osName = 'MacOS';
            break;
        case 'Mac OS':
            osName = 'MacOS';
            break;
        case 'Android':
            break;
        case 'iOS':
            // iOS version formatting
            osVersion = osVersion[1] + '.' + osVersion[2] + '.' + (osVersion[3] | 0);
            break;
    }

    // Flash version detection (legacy)
    let flashVersion = 'no check';
    if (typeof swfobject !== 'undefined') {
        const flash = swfobject.getFlashPlayerVersion();
        if (flash.major > 0) {
            flashVersion = flash.major + '.' + flash.minor + ' r' + flash.release;
        } else {
            flashVersion = '-';
        }
    }

    // Expose browser and system information globally
    window.jscd = {
        screen: screenResolution,
        browser: browserName,
        browserVersion: fullVersion,
        browserMajorVersion: majorVersion,
        mobile: isMobile,
        os: osName,
        osVersion: osVersion,
        cookies: cookiesEnabled,
        flashVersion: flashVersion
    };
})(this);

/**
 * Extract hostname from URL
 * @param {string} url - The URL to parse
 * @returns {string|null} The hostname or null
 */
const getHostname = (url) => {
    const match = url.match(/^https?:\/\/([^\/?#]+)(?:[\/?#]|$)/i);
    return match && match[1];
};

/**
 * Extract filename from URL
 * @param {string} url - The URL to parse
 * @returns {string|null} The filename or null
 */
const getFilename = (url) => {
    const match = url.match(/([^/]*$)/i);
    return match && match[1];
};

/**
 * Resource loading error handler
 * Logs errors when images, scripts, or CSS files fail to load
 * Also detects if ad blockers are blocking resources
 */
window.addEventListener('error', function(event) {
    const watchedTags = ['IMG', 'SCRIPT', 'LINK'];
    const fileTypes = {
        'IMG': 'Picture file',
        'SCRIPT': 'JavaScript file',
        'LINK': 'CSS file'
    };
    
    const target = event.target;
    
    if (watchedTags.indexOf(target.tagName) !== -1) {
        const resourceUrl = target.tagName === 'LINK' ? target.href : target.src;
        console.log('src：' + resourceUrl + ' File ' + fileTypes[target.tagName] + ' failed loading. ');
        
        // Check for ad blocker blocking adsense
        if (resourceUrl === 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js') {
            console.log('adsense blocked');
        }
        
        // Check for ad blocker blocking gpt ads
        if (resourceUrl === 'https://securepubads.g.doubleclick.net/tag/js/gpt.js') {
            console.log('gpt ads blocked');
        }
        
        return true;
    }
}, true);

/**
 * Secondary resource loading error handler
 * Checks if main application JavaScript fails to load from arcai.com
 */
window.addEventListener('error', function(event) {
    const watchedTags = ['IMG', 'SCRIPT', 'LINK'];
    const fileTypes = {
        'IMG': 'Picture file',
        'SCRIPT': 'JavaScript file',
        'LINK': 'CSS file'
    };
    
    const target = event.target;
    
    if (watchedTags.indexOf(target.tagName) !== -1) {
        const resourceUrl = target.tagName === 'LINK' ? target.href : target.src;
        const filename = getFilename(resourceUrl);
        
        console.log('src：' + resourceUrl + ' File ' + fileTypes[target.tagName] + ' failed loading. ');
        
        // Check if main JavaScript from arcai.com failed to load
        if (resourceUrl.match(/arcai.com/i)) {
            if (resourceUrl.match(/main/i) && resourceUrl.match(/js$/i)) {
                domainCheckFailed = true;
            }
        }
        
        return true;
    }
}, true);

// Check for Windows XP
const userAgentLower = navigator.userAgent.toLowerCase();
const isWindowsXP = userAgentLower.indexOf('windows nt 5.1') > 0;

// Browser compatibility warnings
// Show warning if using Safari
if (window.jscd && window.jscd.browser === 'Safari') {
    document.write('<div style=\'color: white\'>Netcut 3.0 needs Google Chrome on MacOS or Windows 7 Above </div>');
}

// Show warning for incompatible OS or Windows XP
if (window.jscd && ((window.jscd.os !== 'Windows' && window.jscd.os !== 'MacOS') || isWindowsXP)) {
    document.write('<div style=\'color: white\'>Netcut for windows needs MacOS and Windows 7 or higher. </div>');
} else {
    // Check Chrome version
    const isChrome = !!window.chrome;
    const chromeVersion = getChromeVersion();
    
    if (chromeVersion < 49 && isChrome) {
        document.write('<div style=\'color: white\'>Netcut for windows needs Google Chrome higher than 49<br>  <a href=\'https://www.google.ca/chrome/browser/desktop/\'>Download && Install Google Chrome </a> <br> Copy this <input type=text size=32 value=\'http://www.arcai.com/netCut/s/\' />  and Paste into Google Chrome address , hit enter</div><p>');
    }
}
