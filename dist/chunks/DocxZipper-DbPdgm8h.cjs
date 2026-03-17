const require_rolldown_runtime = require("./rolldown-runtime-Dp2H1eGw.cjs");
const require_jszip = require("./jszip-DCT9QYaK.cjs");
const require_xml_js = require("./xml-js--DznO7Gk.cjs");
const require_constants = require("./constants-7MkJJnfa.cjs");
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const PDF = "application/pdf";
const HTML = "text/html";
const documentTypes = {
	docx: DOCX,
	pdf: PDF,
	html: HTML
};
var buffer = {};
var base64Js = {};
base64Js.byteLength = byteLength;
base64Js.toByteArray = toByteArray;
base64Js.fromByteArray = fromByteArray;
var lookup = [];
var revLookup = [];
var Arr = typeof Uint8Array !== "undefined" ? Uint8Array : Array;
var code = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
for (var i = 0, len = code.length; i < len; ++i) {
	lookup[i] = code[i];
	revLookup[code.charCodeAt(i)] = i;
}
revLookup["-".charCodeAt(0)] = 62;
revLookup["_".charCodeAt(0)] = 63;
function getLens(b64) {
	var len$1 = b64.length;
	if (len$1 % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
	var validLen = b64.indexOf("=");
	if (validLen === -1) validLen = len$1;
	var placeHoldersLen = validLen === len$1 ? 0 : 4 - validLen % 4;
	return [validLen, placeHoldersLen];
}
function byteLength(b64) {
	var lens = getLens(b64);
	var validLen = lens[0];
	var placeHoldersLen = lens[1];
	return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
}
function _byteLength(b64, validLen, placeHoldersLen) {
	return (validLen + placeHoldersLen) * 3 / 4 - placeHoldersLen;
}
function toByteArray(b64) {
	var tmp;
	var lens = getLens(b64);
	var validLen = lens[0];
	var placeHoldersLen = lens[1];
	var arr = new Arr(_byteLength(b64, validLen, placeHoldersLen));
	var curByte = 0;
	var len$1 = placeHoldersLen > 0 ? validLen - 4 : validLen;
	var i$1;
	for (i$1 = 0; i$1 < len$1; i$1 += 4) {
		tmp = revLookup[b64.charCodeAt(i$1)] << 18 | revLookup[b64.charCodeAt(i$1 + 1)] << 12 | revLookup[b64.charCodeAt(i$1 + 2)] << 6 | revLookup[b64.charCodeAt(i$1 + 3)];
		arr[curByte++] = tmp >> 16 & 255;
		arr[curByte++] = tmp >> 8 & 255;
		arr[curByte++] = tmp & 255;
	}
	if (placeHoldersLen === 2) {
		tmp = revLookup[b64.charCodeAt(i$1)] << 2 | revLookup[b64.charCodeAt(i$1 + 1)] >> 4;
		arr[curByte++] = tmp & 255;
	}
	if (placeHoldersLen === 1) {
		tmp = revLookup[b64.charCodeAt(i$1)] << 10 | revLookup[b64.charCodeAt(i$1 + 1)] << 4 | revLookup[b64.charCodeAt(i$1 + 2)] >> 2;
		arr[curByte++] = tmp >> 8 & 255;
		arr[curByte++] = tmp & 255;
	}
	return arr;
}
function tripletToBase64(num) {
	return lookup[num >> 18 & 63] + lookup[num >> 12 & 63] + lookup[num >> 6 & 63] + lookup[num & 63];
}
function encodeChunk(uint8, start, end) {
	var tmp;
	var output = [];
	for (var i$1 = start; i$1 < end; i$1 += 3) {
		tmp = (uint8[i$1] << 16 & 16711680) + (uint8[i$1 + 1] << 8 & 65280) + (uint8[i$1 + 2] & 255);
		output.push(tripletToBase64(tmp));
	}
	return output.join("");
}
function fromByteArray(uint8) {
	var tmp;
	var len$1 = uint8.length;
	var extraBytes = len$1 % 3;
	var parts = [];
	var maxChunkLength = 16383;
	for (var i$1 = 0, len2 = len$1 - extraBytes; i$1 < len2; i$1 += maxChunkLength) parts.push(encodeChunk(uint8, i$1, i$1 + maxChunkLength > len2 ? len2 : i$1 + maxChunkLength));
	if (extraBytes === 1) {
		tmp = uint8[len$1 - 1];
		parts.push(lookup[tmp >> 2] + lookup[tmp << 4 & 63] + "==");
	} else if (extraBytes === 2) {
		tmp = (uint8[len$1 - 2] << 8) + uint8[len$1 - 1];
		parts.push(lookup[tmp >> 10] + lookup[tmp >> 4 & 63] + lookup[tmp << 2 & 63] + "=");
	}
	return parts.join("");
}
var ieee754 = {};
ieee754.read = function(buffer$1, offset, isLE, mLen, nBytes) {
	var e, m;
	var eLen = nBytes * 8 - mLen - 1;
	var eMax = (1 << eLen) - 1;
	var eBias = eMax >> 1;
	var nBits = -7;
	var i$1 = isLE ? nBytes - 1 : 0;
	var d = isLE ? -1 : 1;
	var s = buffer$1[offset + i$1];
	i$1 += d;
	e = s & (1 << -nBits) - 1;
	s >>= -nBits;
	nBits += eLen;
	for (; nBits > 0; e = e * 256 + buffer$1[offset + i$1], i$1 += d, nBits -= 8);
	m = e & (1 << -nBits) - 1;
	e >>= -nBits;
	nBits += mLen;
	for (; nBits > 0; m = m * 256 + buffer$1[offset + i$1], i$1 += d, nBits -= 8);
	if (e === 0) e = 1 - eBias;
	else if (e === eMax) return m ? NaN : (s ? -1 : 1) * Infinity;
	else {
		m = m + Math.pow(2, mLen);
		e = e - eBias;
	}
	return (s ? -1 : 1) * m * Math.pow(2, e - mLen);
};
ieee754.write = function(buffer$1, value, offset, isLE, mLen, nBytes) {
	var e, m, c;
	var eLen = nBytes * 8 - mLen - 1;
	var eMax = (1 << eLen) - 1;
	var eBias = eMax >> 1;
	var rt = mLen === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
	var i$1 = isLE ? 0 : nBytes - 1;
	var d = isLE ? 1 : -1;
	var s = value < 0 || value === 0 && 1 / value < 0 ? 1 : 0;
	value = Math.abs(value);
	if (isNaN(value) || value === Infinity) {
		m = isNaN(value) ? 1 : 0;
		e = eMax;
	} else {
		e = Math.floor(Math.log(value) / Math.LN2);
		if (value * (c = Math.pow(2, -e)) < 1) {
			e--;
			c *= 2;
		}
		if (e + eBias >= 1) value += rt / c;
		else value += rt * Math.pow(2, 1 - eBias);
		if (value * c >= 2) {
			e++;
			c /= 2;
		}
		if (e + eBias >= eMax) {
			m = 0;
			e = eMax;
		} else if (e + eBias >= 1) {
			m = (value * c - 1) * Math.pow(2, mLen);
			e = e + eBias;
		} else {
			m = value * Math.pow(2, eBias - 1) * Math.pow(2, mLen);
			e = 0;
		}
	}
	for (; mLen >= 8; buffer$1[offset + i$1] = m & 255, i$1 += d, m /= 256, mLen -= 8);
	e = e << mLen | m;
	eLen += mLen;
	for (; eLen > 0; buffer$1[offset + i$1] = e & 255, i$1 += d, e /= 256, eLen -= 8);
	buffer$1[offset + i$1 - d] |= s * 128;
};
(function(exports$1) {
	const base64 = base64Js;
	const ieee754$1 = ieee754;
	const customInspectSymbol = typeof Symbol === "function" && typeof Symbol["for"] === "function" ? Symbol["for"]("nodejs.util.inspect.custom") : null;
	exports$1.Buffer = Buffer$2;
	exports$1.SlowBuffer = SlowBuffer$1;
	exports$1.INSPECT_MAX_BYTES = 50;
	const K_MAX_LENGTH = 2147483647;
	exports$1.kMaxLength = K_MAX_LENGTH;
	const { Uint8Array: GlobalUint8Array, ArrayBuffer: GlobalArrayBuffer, SharedArrayBuffer: GlobalSharedArrayBuffer } = globalThis;
	Buffer$2.TYPED_ARRAY_SUPPORT = typedArraySupport();
	if (!Buffer$2.TYPED_ARRAY_SUPPORT && typeof console !== "undefined" && typeof console.error === "function") console.error("This browser lacks typed array (Uint8Array) support which is required by `buffer` v5.x. Use `buffer` v4.x if you require old browser support.");
	function typedArraySupport() {
		try {
			const arr = new GlobalUint8Array(1);
			const proto = { foo: function() {
				return 42;
			} };
			Object.setPrototypeOf(proto, GlobalUint8Array.prototype);
			Object.setPrototypeOf(arr, proto);
			return arr.foo() === 42;
		} catch (e) {
			return false;
		}
	}
	Object.defineProperty(Buffer$2.prototype, "parent", {
		enumerable: true,
		get: function() {
			if (!Buffer$2.isBuffer(this)) return void 0;
			return this.buffer;
		}
	});
	Object.defineProperty(Buffer$2.prototype, "offset", {
		enumerable: true,
		get: function() {
			if (!Buffer$2.isBuffer(this)) return void 0;
			return this.byteOffset;
		}
	});
	function createBuffer(length) {
		if (length > K_MAX_LENGTH) throw new RangeError("The value \"" + length + "\" is invalid for option \"size\"");
		const buf = new GlobalUint8Array(length);
		Object.setPrototypeOf(buf, Buffer$2.prototype);
		return buf;
	}
	function Buffer$2(arg, encodingOrOffset, length) {
		if (typeof arg === "number") {
			if (typeof encodingOrOffset === "string") throw new TypeError("The \"string\" argument must be of type string. Received type number");
			return allocUnsafe(arg);
		}
		return from(arg, encodingOrOffset, length);
	}
	Buffer$2.poolSize = 8192;
	function from(value, encodingOrOffset, length) {
		if (typeof value === "string") return fromString(value, encodingOrOffset);
		if (GlobalArrayBuffer.isView(value)) return fromArrayView(value);
		if (value == null) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
		if (isInstance(value, GlobalArrayBuffer) || value && isInstance(value.buffer, GlobalArrayBuffer)) return fromArrayBuffer(value, encodingOrOffset, length);
		if (typeof GlobalSharedArrayBuffer !== "undefined" && (isInstance(value, GlobalSharedArrayBuffer) || value && isInstance(value.buffer, GlobalSharedArrayBuffer))) return fromArrayBuffer(value, encodingOrOffset, length);
		if (typeof value === "number") throw new TypeError("The \"value\" argument must not be of type number. Received type number");
		const valueOf = value.valueOf && value.valueOf();
		if (valueOf != null && valueOf !== value) return Buffer$2.from(valueOf, encodingOrOffset, length);
		const b = fromObject(value);
		if (b) return b;
		if (typeof Symbol !== "undefined" && Symbol.toPrimitive != null && typeof value[Symbol.toPrimitive] === "function") return Buffer$2.from(value[Symbol.toPrimitive]("string"), encodingOrOffset, length);
		throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof value);
	}
	Buffer$2.from = function(value, encodingOrOffset, length) {
		return from(value, encodingOrOffset, length);
	};
	Object.setPrototypeOf(Buffer$2.prototype, GlobalUint8Array.prototype);
	Object.setPrototypeOf(Buffer$2, GlobalUint8Array);
	function assertSize(size) {
		if (typeof size !== "number") throw new TypeError("\"size\" argument must be of type number");
		else if (size < 0) throw new RangeError("The value \"" + size + "\" is invalid for option \"size\"");
	}
	function alloc(size, fill, encoding) {
		assertSize(size);
		if (size <= 0) return createBuffer(size);
		if (fill !== void 0) return typeof encoding === "string" ? createBuffer(size).fill(fill, encoding) : createBuffer(size).fill(fill);
		return createBuffer(size);
	}
	Buffer$2.alloc = function(size, fill, encoding) {
		return alloc(size, fill, encoding);
	};
	function allocUnsafe(size) {
		assertSize(size);
		return createBuffer(size < 0 ? 0 : checked(size) | 0);
	}
	Buffer$2.allocUnsafe = function(size) {
		return allocUnsafe(size);
	};
	Buffer$2.allocUnsafeSlow = function(size) {
		return allocUnsafe(size);
	};
	function fromString(string, encoding) {
		if (typeof encoding !== "string" || encoding === "") encoding = "utf8";
		if (!Buffer$2.isEncoding(encoding)) throw new TypeError("Unknown encoding: " + encoding);
		const length = byteLength$1(string, encoding) | 0;
		let buf = createBuffer(length);
		const actual = buf.write(string, encoding);
		if (actual !== length) buf = buf.slice(0, actual);
		return buf;
	}
	function fromArrayLike(array) {
		const length = array.length < 0 ? 0 : checked(array.length) | 0;
		const buf = createBuffer(length);
		for (let i$1 = 0; i$1 < length; i$1 += 1) buf[i$1] = array[i$1] & 255;
		return buf;
	}
	function fromArrayView(arrayView) {
		if (isInstance(arrayView, GlobalUint8Array)) {
			const copy = new GlobalUint8Array(arrayView);
			return fromArrayBuffer(copy.buffer, copy.byteOffset, copy.byteLength);
		}
		return fromArrayLike(arrayView);
	}
	function fromArrayBuffer(array, byteOffset, length) {
		if (byteOffset < 0 || array.byteLength < byteOffset) throw new RangeError("\"offset\" is outside of buffer bounds");
		if (array.byteLength < byteOffset + (length || 0)) throw new RangeError("\"length\" is outside of buffer bounds");
		let buf;
		if (byteOffset === void 0 && length === void 0) buf = new GlobalUint8Array(array);
		else if (length === void 0) buf = new GlobalUint8Array(array, byteOffset);
		else buf = new GlobalUint8Array(array, byteOffset, length);
		Object.setPrototypeOf(buf, Buffer$2.prototype);
		return buf;
	}
	function fromObject(obj) {
		if (Buffer$2.isBuffer(obj)) {
			const len$1 = checked(obj.length) | 0;
			const buf = createBuffer(len$1);
			if (buf.length === 0) return buf;
			obj.copy(buf, 0, 0, len$1);
			return buf;
		}
		if (obj.length !== void 0) {
			if (typeof obj.length !== "number" || numberIsNaN(obj.length)) return createBuffer(0);
			return fromArrayLike(obj);
		}
		if (obj.type === "Buffer" && Array.isArray(obj.data)) return fromArrayLike(obj.data);
	}
	function checked(length) {
		if (length >= K_MAX_LENGTH) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + K_MAX_LENGTH.toString(16) + " bytes");
		return length | 0;
	}
	function SlowBuffer$1(length) {
		if (+length != length) length = 0;
		return Buffer$2.alloc(+length);
	}
	Buffer$2.isBuffer = function isBuffer(b) {
		return b != null && b._isBuffer === true && b !== Buffer$2.prototype;
	};
	Buffer$2.compare = function compare(a, b) {
		if (isInstance(a, GlobalUint8Array)) a = Buffer$2.from(a, a.offset, a.byteLength);
		if (isInstance(b, GlobalUint8Array)) b = Buffer$2.from(b, b.offset, b.byteLength);
		if (!Buffer$2.isBuffer(a) || !Buffer$2.isBuffer(b)) throw new TypeError("The \"buf1\", \"buf2\" arguments must be one of type Buffer or Uint8Array");
		if (a === b) return 0;
		let x = a.length;
		let y = b.length;
		for (let i$1 = 0, len$1 = Math.min(x, y); i$1 < len$1; ++i$1) if (a[i$1] !== b[i$1]) {
			x = a[i$1];
			y = b[i$1];
			break;
		}
		if (x < y) return -1;
		if (y < x) return 1;
		return 0;
	};
	Buffer$2.isEncoding = function isEncoding(encoding) {
		switch (String(encoding).toLowerCase()) {
			case "hex":
			case "utf8":
			case "utf-8":
			case "ascii":
			case "latin1":
			case "binary":
			case "base64":
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return true;
			default: return false;
		}
	};
	Buffer$2.concat = function concat(list, length) {
		if (!Array.isArray(list)) throw new TypeError("\"list\" argument must be an Array of Buffers");
		if (list.length === 0) return Buffer$2.alloc(0);
		let i$1;
		if (length === void 0) {
			length = 0;
			for (i$1 = 0; i$1 < list.length; ++i$1) length += list[i$1].length;
		}
		const buffer$1 = Buffer$2.allocUnsafe(length);
		let pos = 0;
		for (i$1 = 0; i$1 < list.length; ++i$1) {
			let buf = list[i$1];
			if (isInstance(buf, GlobalUint8Array)) if (pos + buf.length > buffer$1.length) {
				if (!Buffer$2.isBuffer(buf)) buf = Buffer$2.from(buf);
				buf.copy(buffer$1, pos);
			} else GlobalUint8Array.prototype.set.call(buffer$1, buf, pos);
			else if (!Buffer$2.isBuffer(buf)) throw new TypeError("\"list\" argument must be an Array of Buffers");
			else buf.copy(buffer$1, pos);
			pos += buf.length;
		}
		return buffer$1;
	};
	function byteLength$1(string, encoding) {
		if (Buffer$2.isBuffer(string)) return string.length;
		if (GlobalArrayBuffer.isView(string) || isInstance(string, GlobalArrayBuffer)) return string.byteLength;
		if (typeof string !== "string") throw new TypeError("The \"string\" argument must be one of type string, Buffer, or ArrayBuffer. Received type " + typeof string);
		const len$1 = string.length;
		const mustMatch = arguments.length > 2 && arguments[2] === true;
		if (!mustMatch && len$1 === 0) return 0;
		let loweredCase = false;
		for (;;) switch (encoding) {
			case "ascii":
			case "latin1":
			case "binary": return len$1;
			case "utf8":
			case "utf-8": return utf8ToBytes(string).length;
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return len$1 * 2;
			case "hex": return len$1 >>> 1;
			case "base64": return base64ToBytes(string).length;
			default:
				if (loweredCase) return mustMatch ? -1 : utf8ToBytes(string).length;
				encoding = ("" + encoding).toLowerCase();
				loweredCase = true;
		}
	}
	Buffer$2.byteLength = byteLength$1;
	function slowToString(encoding, start, end) {
		let loweredCase = false;
		if (start === void 0 || start < 0) start = 0;
		if (start > this.length) return "";
		if (end === void 0 || end > this.length) end = this.length;
		if (end <= 0) return "";
		end >>>= 0;
		start >>>= 0;
		if (end <= start) return "";
		if (!encoding) encoding = "utf8";
		while (true) switch (encoding) {
			case "hex": return hexSlice(this, start, end);
			case "utf8":
			case "utf-8": return utf8Slice(this, start, end);
			case "ascii": return asciiSlice(this, start, end);
			case "latin1":
			case "binary": return latin1Slice(this, start, end);
			case "base64": return base64Slice(this, start, end);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return utf16leSlice(this, start, end);
			default:
				if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
				encoding = (encoding + "").toLowerCase();
				loweredCase = true;
		}
	}
	Buffer$2.prototype._isBuffer = true;
	function swap(b, n, m) {
		const i$1 = b[n];
		b[n] = b[m];
		b[m] = i$1;
	}
	Buffer$2.prototype.swap16 = function swap16() {
		const len$1 = this.length;
		if (len$1 % 2 !== 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
		for (let i$1 = 0; i$1 < len$1; i$1 += 2) swap(this, i$1, i$1 + 1);
		return this;
	};
	Buffer$2.prototype.swap32 = function swap32() {
		const len$1 = this.length;
		if (len$1 % 4 !== 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
		for (let i$1 = 0; i$1 < len$1; i$1 += 4) {
			swap(this, i$1, i$1 + 3);
			swap(this, i$1 + 1, i$1 + 2);
		}
		return this;
	};
	Buffer$2.prototype.swap64 = function swap64() {
		const len$1 = this.length;
		if (len$1 % 8 !== 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
		for (let i$1 = 0; i$1 < len$1; i$1 += 8) {
			swap(this, i$1, i$1 + 7);
			swap(this, i$1 + 1, i$1 + 6);
			swap(this, i$1 + 2, i$1 + 5);
			swap(this, i$1 + 3, i$1 + 4);
		}
		return this;
	};
	Buffer$2.prototype.toString = function toString() {
		const length = this.length;
		if (length === 0) return "";
		if (arguments.length === 0) return utf8Slice(this, 0, length);
		return slowToString.apply(this, arguments);
	};
	Buffer$2.prototype.toLocaleString = Buffer$2.prototype.toString;
	Buffer$2.prototype.equals = function equals(b) {
		if (!Buffer$2.isBuffer(b)) throw new TypeError("Argument must be a Buffer");
		if (this === b) return true;
		return Buffer$2.compare(this, b) === 0;
	};
	Buffer$2.prototype.inspect = function inspect() {
		let str = "";
		const max = exports$1.INSPECT_MAX_BYTES;
		str = this.toString("hex", 0, max).replace(/(.{2})/g, "$1 ").trim();
		if (this.length > max) str += " ... ";
		return "<Buffer " + str + ">";
	};
	if (customInspectSymbol) Buffer$2.prototype[customInspectSymbol] = Buffer$2.prototype.inspect;
	Buffer$2.prototype.compare = function compare(target, start, end, thisStart, thisEnd) {
		if (isInstance(target, GlobalUint8Array)) target = Buffer$2.from(target, target.offset, target.byteLength);
		if (!Buffer$2.isBuffer(target)) throw new TypeError("The \"target\" argument must be one of type Buffer or Uint8Array. Received type " + typeof target);
		if (start === void 0) start = 0;
		if (end === void 0) end = target ? target.length : 0;
		if (thisStart === void 0) thisStart = 0;
		if (thisEnd === void 0) thisEnd = this.length;
		if (start < 0 || end > target.length || thisStart < 0 || thisEnd > this.length) throw new RangeError("out of range index");
		if (thisStart >= thisEnd && start >= end) return 0;
		if (thisStart >= thisEnd) return -1;
		if (start >= end) return 1;
		start >>>= 0;
		end >>>= 0;
		thisStart >>>= 0;
		thisEnd >>>= 0;
		if (this === target) return 0;
		let x = thisEnd - thisStart;
		let y = end - start;
		const len$1 = Math.min(x, y);
		const thisCopy = this.slice(thisStart, thisEnd);
		const targetCopy = target.slice(start, end);
		for (let i$1 = 0; i$1 < len$1; ++i$1) if (thisCopy[i$1] !== targetCopy[i$1]) {
			x = thisCopy[i$1];
			y = targetCopy[i$1];
			break;
		}
		if (x < y) return -1;
		if (y < x) return 1;
		return 0;
	};
	function bidirectionalIndexOf(buffer$1, val, byteOffset, encoding, dir) {
		if (buffer$1.length === 0) return -1;
		if (typeof byteOffset === "string") {
			encoding = byteOffset;
			byteOffset = 0;
		} else if (byteOffset > 2147483647) byteOffset = 2147483647;
		else if (byteOffset < -2147483648) byteOffset = -2147483648;
		byteOffset = +byteOffset;
		if (numberIsNaN(byteOffset)) byteOffset = dir ? 0 : buffer$1.length - 1;
		if (byteOffset < 0) byteOffset = buffer$1.length + byteOffset;
		if (byteOffset >= buffer$1.length) if (dir) return -1;
		else byteOffset = buffer$1.length - 1;
		else if (byteOffset < 0) if (dir) byteOffset = 0;
		else return -1;
		if (typeof val === "string") val = Buffer$2.from(val, encoding);
		if (Buffer$2.isBuffer(val)) {
			if (val.length === 0) return -1;
			return arrayIndexOf(buffer$1, val, byteOffset, encoding, dir);
		} else if (typeof val === "number") {
			val = val & 255;
			if (typeof GlobalUint8Array.prototype.indexOf === "function") if (dir) return GlobalUint8Array.prototype.indexOf.call(buffer$1, val, byteOffset);
			else return GlobalUint8Array.prototype.lastIndexOf.call(buffer$1, val, byteOffset);
			return arrayIndexOf(buffer$1, [val], byteOffset, encoding, dir);
		}
		throw new TypeError("val must be string, number or Buffer");
	}
	function arrayIndexOf(arr, val, byteOffset, encoding, dir) {
		let indexSize = 1;
		let arrLength = arr.length;
		let valLength = val.length;
		if (encoding !== void 0) {
			encoding = String(encoding).toLowerCase();
			if (encoding === "ucs2" || encoding === "ucs-2" || encoding === "utf16le" || encoding === "utf-16le") {
				if (arr.length < 2 || val.length < 2) return -1;
				indexSize = 2;
				arrLength /= 2;
				valLength /= 2;
				byteOffset /= 2;
			}
		}
		function read(buf, i$2) {
			if (indexSize === 1) return buf[i$2];
			else return buf.readUInt16BE(i$2 * indexSize);
		}
		let i$1;
		if (dir) {
			let foundIndex = -1;
			for (i$1 = byteOffset; i$1 < arrLength; i$1++) if (read(arr, i$1) === read(val, foundIndex === -1 ? 0 : i$1 - foundIndex)) {
				if (foundIndex === -1) foundIndex = i$1;
				if (i$1 - foundIndex + 1 === valLength) return foundIndex * indexSize;
			} else {
				if (foundIndex !== -1) i$1 -= i$1 - foundIndex;
				foundIndex = -1;
			}
		} else {
			if (byteOffset + valLength > arrLength) byteOffset = arrLength - valLength;
			for (i$1 = byteOffset; i$1 >= 0; i$1--) {
				let found = true;
				for (let j = 0; j < valLength; j++) if (read(arr, i$1 + j) !== read(val, j)) {
					found = false;
					break;
				}
				if (found) return i$1;
			}
		}
		return -1;
	}
	Buffer$2.prototype.includes = function includes(val, byteOffset, encoding) {
		return this.indexOf(val, byteOffset, encoding) !== -1;
	};
	Buffer$2.prototype.indexOf = function indexOf(val, byteOffset, encoding) {
		return bidirectionalIndexOf(this, val, byteOffset, encoding, true);
	};
	Buffer$2.prototype.lastIndexOf = function lastIndexOf(val, byteOffset, encoding) {
		return bidirectionalIndexOf(this, val, byteOffset, encoding, false);
	};
	function hexWrite(buf, string, offset, length) {
		offset = Number(offset) || 0;
		const remaining = buf.length - offset;
		if (!length) length = remaining;
		else {
			length = Number(length);
			if (length > remaining) length = remaining;
		}
		const strLen = string.length;
		if (length > strLen / 2) length = strLen / 2;
		let i$1;
		for (i$1 = 0; i$1 < length; ++i$1) {
			const parsed = parseInt(string.substr(i$1 * 2, 2), 16);
			if (numberIsNaN(parsed)) return i$1;
			buf[offset + i$1] = parsed;
		}
		return i$1;
	}
	function utf8Write(buf, string, offset, length) {
		return blitBuffer(utf8ToBytes(string, buf.length - offset), buf, offset, length);
	}
	function asciiWrite(buf, string, offset, length) {
		return blitBuffer(asciiToBytes(string), buf, offset, length);
	}
	function base64Write(buf, string, offset, length) {
		return blitBuffer(base64ToBytes(string), buf, offset, length);
	}
	function ucs2Write(buf, string, offset, length) {
		return blitBuffer(utf16leToBytes(string, buf.length - offset), buf, offset, length);
	}
	Buffer$2.prototype.write = function write(string, offset, length, encoding) {
		if (offset === void 0) {
			encoding = "utf8";
			length = this.length;
			offset = 0;
		} else if (length === void 0 && typeof offset === "string") {
			encoding = offset;
			length = this.length;
			offset = 0;
		} else if (isFinite(offset)) {
			offset = offset >>> 0;
			if (isFinite(length)) {
				length = length >>> 0;
				if (encoding === void 0) encoding = "utf8";
			} else {
				encoding = length;
				length = void 0;
			}
		} else throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
		const remaining = this.length - offset;
		if (length === void 0 || length > remaining) length = remaining;
		if (string.length > 0 && (length < 0 || offset < 0) || offset > this.length) throw new RangeError("Attempt to write outside buffer bounds");
		if (!encoding) encoding = "utf8";
		let loweredCase = false;
		for (;;) switch (encoding) {
			case "hex": return hexWrite(this, string, offset, length);
			case "utf8":
			case "utf-8": return utf8Write(this, string, offset, length);
			case "ascii":
			case "latin1":
			case "binary": return asciiWrite(this, string, offset, length);
			case "base64": return base64Write(this, string, offset, length);
			case "ucs2":
			case "ucs-2":
			case "utf16le":
			case "utf-16le": return ucs2Write(this, string, offset, length);
			default:
				if (loweredCase) throw new TypeError("Unknown encoding: " + encoding);
				encoding = ("" + encoding).toLowerCase();
				loweredCase = true;
		}
	};
	Buffer$2.prototype.toJSON = function toJSON() {
		return {
			type: "Buffer",
			data: Array.prototype.slice.call(this._arr || this, 0)
		};
	};
	function base64Slice(buf, start, end) {
		if (start === 0 && end === buf.length) return base64.fromByteArray(buf);
		else return base64.fromByteArray(buf.slice(start, end));
	}
	function utf8Slice(buf, start, end) {
		end = Math.min(buf.length, end);
		const res = [];
		let i$1 = start;
		while (i$1 < end) {
			const firstByte = buf[i$1];
			let codePoint = null;
			let bytesPerSequence = firstByte > 239 ? 4 : firstByte > 223 ? 3 : firstByte > 191 ? 2 : 1;
			if (i$1 + bytesPerSequence <= end) {
				let secondByte, thirdByte, fourthByte, tempCodePoint;
				switch (bytesPerSequence) {
					case 1:
						if (firstByte < 128) codePoint = firstByte;
						break;
					case 2:
						secondByte = buf[i$1 + 1];
						if ((secondByte & 192) === 128) {
							tempCodePoint = (firstByte & 31) << 6 | secondByte & 63;
							if (tempCodePoint > 127) codePoint = tempCodePoint;
						}
						break;
					case 3:
						secondByte = buf[i$1 + 1];
						thirdByte = buf[i$1 + 2];
						if ((secondByte & 192) === 128 && (thirdByte & 192) === 128) {
							tempCodePoint = (firstByte & 15) << 12 | (secondByte & 63) << 6 | thirdByte & 63;
							if (tempCodePoint > 2047 && (tempCodePoint < 55296 || tempCodePoint > 57343)) codePoint = tempCodePoint;
						}
						break;
					case 4:
						secondByte = buf[i$1 + 1];
						thirdByte = buf[i$1 + 2];
						fourthByte = buf[i$1 + 3];
						if ((secondByte & 192) === 128 && (thirdByte & 192) === 128 && (fourthByte & 192) === 128) {
							tempCodePoint = (firstByte & 15) << 18 | (secondByte & 63) << 12 | (thirdByte & 63) << 6 | fourthByte & 63;
							if (tempCodePoint > 65535 && tempCodePoint < 1114112) codePoint = tempCodePoint;
						}
				}
			}
			if (codePoint === null) {
				codePoint = 65533;
				bytesPerSequence = 1;
			} else if (codePoint > 65535) {
				codePoint -= 65536;
				res.push(codePoint >>> 10 & 1023 | 55296);
				codePoint = 56320 | codePoint & 1023;
			}
			res.push(codePoint);
			i$1 += bytesPerSequence;
		}
		return decodeCodePointsArray(res);
	}
	const MAX_ARGUMENTS_LENGTH = 4096;
	function decodeCodePointsArray(codePoints) {
		const len$1 = codePoints.length;
		if (len$1 <= MAX_ARGUMENTS_LENGTH) return String.fromCharCode.apply(String, codePoints);
		let res = "";
		let i$1 = 0;
		while (i$1 < len$1) res += String.fromCharCode.apply(String, codePoints.slice(i$1, i$1 += MAX_ARGUMENTS_LENGTH));
		return res;
	}
	function asciiSlice(buf, start, end) {
		let ret = "";
		end = Math.min(buf.length, end);
		for (let i$1 = start; i$1 < end; ++i$1) ret += String.fromCharCode(buf[i$1] & 127);
		return ret;
	}
	function latin1Slice(buf, start, end) {
		let ret = "";
		end = Math.min(buf.length, end);
		for (let i$1 = start; i$1 < end; ++i$1) ret += String.fromCharCode(buf[i$1]);
		return ret;
	}
	function hexSlice(buf, start, end) {
		const len$1 = buf.length;
		if (!start || start < 0) start = 0;
		if (!end || end < 0 || end > len$1) end = len$1;
		let out = "";
		for (let i$1 = start; i$1 < end; ++i$1) out += hexSliceLookupTable[buf[i$1]];
		return out;
	}
	function utf16leSlice(buf, start, end) {
		const bytes = buf.slice(start, end);
		let res = "";
		for (let i$1 = 0; i$1 < bytes.length - 1; i$1 += 2) res += String.fromCharCode(bytes[i$1] + bytes[i$1 + 1] * 256);
		return res;
	}
	Buffer$2.prototype.slice = function slice(start, end) {
		const len$1 = this.length;
		start = ~~start;
		end = end === void 0 ? len$1 : ~~end;
		if (start < 0) {
			start += len$1;
			if (start < 0) start = 0;
		} else if (start > len$1) start = len$1;
		if (end < 0) {
			end += len$1;
			if (end < 0) end = 0;
		} else if (end > len$1) end = len$1;
		if (end < start) end = start;
		const newBuf = this.subarray(start, end);
		Object.setPrototypeOf(newBuf, Buffer$2.prototype);
		return newBuf;
	};
	function checkOffset(offset, ext, length) {
		if (offset % 1 !== 0 || offset < 0) throw new RangeError("offset is not uint");
		if (offset + ext > length) throw new RangeError("Trying to access beyond buffer length");
	}
	Buffer$2.prototype.readUintLE = Buffer$2.prototype.readUIntLE = function readUIntLE(offset, byteLength$2, noAssert) {
		offset = offset >>> 0;
		byteLength$2 = byteLength$2 >>> 0;
		if (!noAssert) checkOffset(offset, byteLength$2, this.length);
		let val = this[offset];
		let mul = 1;
		let i$1 = 0;
		while (++i$1 < byteLength$2 && (mul *= 256)) val += this[offset + i$1] * mul;
		return val;
	};
	Buffer$2.prototype.readUintBE = Buffer$2.prototype.readUIntBE = function readUIntBE(offset, byteLength$2, noAssert) {
		offset = offset >>> 0;
		byteLength$2 = byteLength$2 >>> 0;
		if (!noAssert) checkOffset(offset, byteLength$2, this.length);
		let val = this[offset + --byteLength$2];
		let mul = 1;
		while (byteLength$2 > 0 && (mul *= 256)) val += this[offset + --byteLength$2] * mul;
		return val;
	};
	Buffer$2.prototype.readUint8 = Buffer$2.prototype.readUInt8 = function readUInt8(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 1, this.length);
		return this[offset];
	};
	Buffer$2.prototype.readUint16LE = Buffer$2.prototype.readUInt16LE = function readUInt16LE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 2, this.length);
		return this[offset] | this[offset + 1] << 8;
	};
	Buffer$2.prototype.readUint16BE = Buffer$2.prototype.readUInt16BE = function readUInt16BE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 2, this.length);
		return this[offset] << 8 | this[offset + 1];
	};
	Buffer$2.prototype.readUint32LE = Buffer$2.prototype.readUInt32LE = function readUInt32LE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 4, this.length);
		return (this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16) + this[offset + 3] * 16777216;
	};
	Buffer$2.prototype.readUint32BE = Buffer$2.prototype.readUInt32BE = function readUInt32BE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 4, this.length);
		return this[offset] * 16777216 + (this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3]);
	};
	Buffer$2.prototype.readBigUInt64LE = defineBigIntMethod(function readBigUInt64LE(offset) {
		offset = offset >>> 0;
		validateNumber(offset, "offset");
		const first = this[offset];
		const last = this[offset + 7];
		if (first === void 0 || last === void 0) boundsError(offset, this.length - 8);
		const lo = first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24;
		const hi = this[++offset] + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + last * 2 ** 24;
		return BigInt(lo) + (BigInt(hi) << BigInt(32));
	});
	Buffer$2.prototype.readBigUInt64BE = defineBigIntMethod(function readBigUInt64BE(offset) {
		offset = offset >>> 0;
		validateNumber(offset, "offset");
		const first = this[offset];
		const last = this[offset + 7];
		if (first === void 0 || last === void 0) boundsError(offset, this.length - 8);
		const hi = first * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
		const lo = this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last;
		return (BigInt(hi) << BigInt(32)) + BigInt(lo);
	});
	Buffer$2.prototype.readIntLE = function readIntLE(offset, byteLength$2, noAssert) {
		offset = offset >>> 0;
		byteLength$2 = byteLength$2 >>> 0;
		if (!noAssert) checkOffset(offset, byteLength$2, this.length);
		let val = this[offset];
		let mul = 1;
		let i$1 = 0;
		while (++i$1 < byteLength$2 && (mul *= 256)) val += this[offset + i$1] * mul;
		mul *= 128;
		if (val >= mul) val -= Math.pow(2, 8 * byteLength$2);
		return val;
	};
	Buffer$2.prototype.readIntBE = function readIntBE(offset, byteLength$2, noAssert) {
		offset = offset >>> 0;
		byteLength$2 = byteLength$2 >>> 0;
		if (!noAssert) checkOffset(offset, byteLength$2, this.length);
		let i$1 = byteLength$2;
		let mul = 1;
		let val = this[offset + --i$1];
		while (i$1 > 0 && (mul *= 256)) val += this[offset + --i$1] * mul;
		mul *= 128;
		if (val >= mul) val -= Math.pow(2, 8 * byteLength$2);
		return val;
	};
	Buffer$2.prototype.readInt8 = function readInt8(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 1, this.length);
		if (!(this[offset] & 128)) return this[offset];
		return (255 - this[offset] + 1) * -1;
	};
	Buffer$2.prototype.readInt16LE = function readInt16LE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 2, this.length);
		const val = this[offset] | this[offset + 1] << 8;
		return val & 32768 ? val | 4294901760 : val;
	};
	Buffer$2.prototype.readInt16BE = function readInt16BE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 2, this.length);
		const val = this[offset + 1] | this[offset] << 8;
		return val & 32768 ? val | 4294901760 : val;
	};
	Buffer$2.prototype.readInt32LE = function readInt32LE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 4, this.length);
		return this[offset] | this[offset + 1] << 8 | this[offset + 2] << 16 | this[offset + 3] << 24;
	};
	Buffer$2.prototype.readInt32BE = function readInt32BE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 4, this.length);
		return this[offset] << 24 | this[offset + 1] << 16 | this[offset + 2] << 8 | this[offset + 3];
	};
	Buffer$2.prototype.readBigInt64LE = defineBigIntMethod(function readBigInt64LE(offset) {
		offset = offset >>> 0;
		validateNumber(offset, "offset");
		const first = this[offset];
		const last = this[offset + 7];
		if (first === void 0 || last === void 0) boundsError(offset, this.length - 8);
		const val = this[offset + 4] + this[offset + 5] * 2 ** 8 + this[offset + 6] * 2 ** 16 + (last << 24);
		return (BigInt(val) << BigInt(32)) + BigInt(first + this[++offset] * 2 ** 8 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 24);
	});
	Buffer$2.prototype.readBigInt64BE = defineBigIntMethod(function readBigInt64BE(offset) {
		offset = offset >>> 0;
		validateNumber(offset, "offset");
		const first = this[offset];
		const last = this[offset + 7];
		if (first === void 0 || last === void 0) boundsError(offset, this.length - 8);
		const val = (first << 24) + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + this[++offset];
		return (BigInt(val) << BigInt(32)) + BigInt(this[++offset] * 2 ** 24 + this[++offset] * 2 ** 16 + this[++offset] * 2 ** 8 + last);
	});
	Buffer$2.prototype.readFloatLE = function readFloatLE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 4, this.length);
		return ieee754$1.read(this, offset, true, 23, 4);
	};
	Buffer$2.prototype.readFloatBE = function readFloatBE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 4, this.length);
		return ieee754$1.read(this, offset, false, 23, 4);
	};
	Buffer$2.prototype.readDoubleLE = function readDoubleLE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 8, this.length);
		return ieee754$1.read(this, offset, true, 52, 8);
	};
	Buffer$2.prototype.readDoubleBE = function readDoubleBE(offset, noAssert) {
		offset = offset >>> 0;
		if (!noAssert) checkOffset(offset, 8, this.length);
		return ieee754$1.read(this, offset, false, 52, 8);
	};
	function checkInt(buf, value, offset, ext, max, min) {
		if (!Buffer$2.isBuffer(buf)) throw new TypeError("\"buffer\" argument must be a Buffer instance");
		if (value > max || value < min) throw new RangeError("\"value\" argument is out of bounds");
		if (offset + ext > buf.length) throw new RangeError("Index out of range");
	}
	Buffer$2.prototype.writeUintLE = Buffer$2.prototype.writeUIntLE = function writeUIntLE(value, offset, byteLength$2, noAssert) {
		value = +value;
		offset = offset >>> 0;
		byteLength$2 = byteLength$2 >>> 0;
		if (!noAssert) {
			const maxBytes = Math.pow(2, 8 * byteLength$2) - 1;
			checkInt(this, value, offset, byteLength$2, maxBytes, 0);
		}
		let mul = 1;
		let i$1 = 0;
		this[offset] = value & 255;
		while (++i$1 < byteLength$2 && (mul *= 256)) this[offset + i$1] = value / mul & 255;
		return offset + byteLength$2;
	};
	Buffer$2.prototype.writeUintBE = Buffer$2.prototype.writeUIntBE = function writeUIntBE(value, offset, byteLength$2, noAssert) {
		value = +value;
		offset = offset >>> 0;
		byteLength$2 = byteLength$2 >>> 0;
		if (!noAssert) {
			const maxBytes = Math.pow(2, 8 * byteLength$2) - 1;
			checkInt(this, value, offset, byteLength$2, maxBytes, 0);
		}
		let i$1 = byteLength$2 - 1;
		let mul = 1;
		this[offset + i$1] = value & 255;
		while (--i$1 >= 0 && (mul *= 256)) this[offset + i$1] = value / mul & 255;
		return offset + byteLength$2;
	};
	Buffer$2.prototype.writeUint8 = Buffer$2.prototype.writeUInt8 = function writeUInt8(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 1, 255, 0);
		this[offset] = value & 255;
		return offset + 1;
	};
	Buffer$2.prototype.writeUint16LE = Buffer$2.prototype.writeUInt16LE = function writeUInt16LE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
		this[offset] = value & 255;
		this[offset + 1] = value >>> 8;
		return offset + 2;
	};
	Buffer$2.prototype.writeUint16BE = Buffer$2.prototype.writeUInt16BE = function writeUInt16BE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 2, 65535, 0);
		this[offset] = value >>> 8;
		this[offset + 1] = value & 255;
		return offset + 2;
	};
	Buffer$2.prototype.writeUint32LE = Buffer$2.prototype.writeUInt32LE = function writeUInt32LE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
		this[offset + 3] = value >>> 24;
		this[offset + 2] = value >>> 16;
		this[offset + 1] = value >>> 8;
		this[offset] = value & 255;
		return offset + 4;
	};
	Buffer$2.prototype.writeUint32BE = Buffer$2.prototype.writeUInt32BE = function writeUInt32BE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 4, 4294967295, 0);
		this[offset] = value >>> 24;
		this[offset + 1] = value >>> 16;
		this[offset + 2] = value >>> 8;
		this[offset + 3] = value & 255;
		return offset + 4;
	};
	function wrtBigUInt64LE(buf, value, offset, min, max) {
		checkIntBI(value, min, max, buf, offset, 7);
		let lo = Number(value & BigInt(4294967295));
		buf[offset++] = lo;
		lo = lo >> 8;
		buf[offset++] = lo;
		lo = lo >> 8;
		buf[offset++] = lo;
		lo = lo >> 8;
		buf[offset++] = lo;
		let hi = Number(value >> BigInt(32) & BigInt(4294967295));
		buf[offset++] = hi;
		hi = hi >> 8;
		buf[offset++] = hi;
		hi = hi >> 8;
		buf[offset++] = hi;
		hi = hi >> 8;
		buf[offset++] = hi;
		return offset;
	}
	function wrtBigUInt64BE(buf, value, offset, min, max) {
		checkIntBI(value, min, max, buf, offset, 7);
		let lo = Number(value & BigInt(4294967295));
		buf[offset + 7] = lo;
		lo = lo >> 8;
		buf[offset + 6] = lo;
		lo = lo >> 8;
		buf[offset + 5] = lo;
		lo = lo >> 8;
		buf[offset + 4] = lo;
		let hi = Number(value >> BigInt(32) & BigInt(4294967295));
		buf[offset + 3] = hi;
		hi = hi >> 8;
		buf[offset + 2] = hi;
		hi = hi >> 8;
		buf[offset + 1] = hi;
		hi = hi >> 8;
		buf[offset] = hi;
		return offset + 8;
	}
	Buffer$2.prototype.writeBigUInt64LE = defineBigIntMethod(function writeBigUInt64LE(value, offset = 0) {
		return wrtBigUInt64LE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
	});
	Buffer$2.prototype.writeBigUInt64BE = defineBigIntMethod(function writeBigUInt64BE(value, offset = 0) {
		return wrtBigUInt64BE(this, value, offset, BigInt(0), BigInt("0xffffffffffffffff"));
	});
	Buffer$2.prototype.writeIntLE = function writeIntLE(value, offset, byteLength$2, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) {
			const limit = Math.pow(2, 8 * byteLength$2 - 1);
			checkInt(this, value, offset, byteLength$2, limit - 1, -limit);
		}
		let i$1 = 0;
		let mul = 1;
		let sub = 0;
		this[offset] = value & 255;
		while (++i$1 < byteLength$2 && (mul *= 256)) {
			if (value < 0 && sub === 0 && this[offset + i$1 - 1] !== 0) sub = 1;
			this[offset + i$1] = (value / mul >> 0) - sub & 255;
		}
		return offset + byteLength$2;
	};
	Buffer$2.prototype.writeIntBE = function writeIntBE(value, offset, byteLength$2, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) {
			const limit = Math.pow(2, 8 * byteLength$2 - 1);
			checkInt(this, value, offset, byteLength$2, limit - 1, -limit);
		}
		let i$1 = byteLength$2 - 1;
		let mul = 1;
		let sub = 0;
		this[offset + i$1] = value & 255;
		while (--i$1 >= 0 && (mul *= 256)) {
			if (value < 0 && sub === 0 && this[offset + i$1 + 1] !== 0) sub = 1;
			this[offset + i$1] = (value / mul >> 0) - sub & 255;
		}
		return offset + byteLength$2;
	};
	Buffer$2.prototype.writeInt8 = function writeInt8(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 1, 127, -128);
		if (value < 0) value = 255 + value + 1;
		this[offset] = value & 255;
		return offset + 1;
	};
	Buffer$2.prototype.writeInt16LE = function writeInt16LE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
		this[offset] = value & 255;
		this[offset + 1] = value >>> 8;
		return offset + 2;
	};
	Buffer$2.prototype.writeInt16BE = function writeInt16BE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 2, 32767, -32768);
		this[offset] = value >>> 8;
		this[offset + 1] = value & 255;
		return offset + 2;
	};
	Buffer$2.prototype.writeInt32LE = function writeInt32LE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
		this[offset] = value & 255;
		this[offset + 1] = value >>> 8;
		this[offset + 2] = value >>> 16;
		this[offset + 3] = value >>> 24;
		return offset + 4;
	};
	Buffer$2.prototype.writeInt32BE = function writeInt32BE(value, offset, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkInt(this, value, offset, 4, 2147483647, -2147483648);
		if (value < 0) value = 4294967295 + value + 1;
		this[offset] = value >>> 24;
		this[offset + 1] = value >>> 16;
		this[offset + 2] = value >>> 8;
		this[offset + 3] = value & 255;
		return offset + 4;
	};
	Buffer$2.prototype.writeBigInt64LE = defineBigIntMethod(function writeBigInt64LE(value, offset = 0) {
		return wrtBigUInt64LE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	});
	Buffer$2.prototype.writeBigInt64BE = defineBigIntMethod(function writeBigInt64BE(value, offset = 0) {
		return wrtBigUInt64BE(this, value, offset, -BigInt("0x8000000000000000"), BigInt("0x7fffffffffffffff"));
	});
	function checkIEEE754(buf, value, offset, ext, max, min) {
		if (offset + ext > buf.length) throw new RangeError("Index out of range");
		if (offset < 0) throw new RangeError("Index out of range");
	}
	function writeFloat(buf, value, offset, littleEndian, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkIEEE754(buf, value, offset, 4);
		ieee754$1.write(buf, value, offset, littleEndian, 23, 4);
		return offset + 4;
	}
	Buffer$2.prototype.writeFloatLE = function writeFloatLE(value, offset, noAssert) {
		return writeFloat(this, value, offset, true, noAssert);
	};
	Buffer$2.prototype.writeFloatBE = function writeFloatBE(value, offset, noAssert) {
		return writeFloat(this, value, offset, false, noAssert);
	};
	function writeDouble(buf, value, offset, littleEndian, noAssert) {
		value = +value;
		offset = offset >>> 0;
		if (!noAssert) checkIEEE754(buf, value, offset, 8);
		ieee754$1.write(buf, value, offset, littleEndian, 52, 8);
		return offset + 8;
	}
	Buffer$2.prototype.writeDoubleLE = function writeDoubleLE(value, offset, noAssert) {
		return writeDouble(this, value, offset, true, noAssert);
	};
	Buffer$2.prototype.writeDoubleBE = function writeDoubleBE(value, offset, noAssert) {
		return writeDouble(this, value, offset, false, noAssert);
	};
	Buffer$2.prototype.copy = function copy(target, targetStart, start, end) {
		if (!Buffer$2.isBuffer(target)) throw new TypeError("argument should be a Buffer");
		if (!start) start = 0;
		if (!end && end !== 0) end = this.length;
		if (targetStart >= target.length) targetStart = target.length;
		if (!targetStart) targetStart = 0;
		if (end > 0 && end < start) end = start;
		if (end === start) return 0;
		if (target.length === 0 || this.length === 0) return 0;
		if (targetStart < 0) throw new RangeError("targetStart out of bounds");
		if (start < 0 || start >= this.length) throw new RangeError("Index out of range");
		if (end < 0) throw new RangeError("sourceEnd out of bounds");
		if (end > this.length) end = this.length;
		if (target.length - targetStart < end - start) end = target.length - targetStart + start;
		const len$1 = end - start;
		if (this === target && typeof GlobalUint8Array.prototype.copyWithin === "function") this.copyWithin(targetStart, start, end);
		else GlobalUint8Array.prototype.set.call(target, this.subarray(start, end), targetStart);
		return len$1;
	};
	Buffer$2.prototype.fill = function fill(val, start, end, encoding) {
		if (typeof val === "string") {
			if (typeof start === "string") {
				encoding = start;
				start = 0;
				end = this.length;
			} else if (typeof end === "string") {
				encoding = end;
				end = this.length;
			}
			if (encoding !== void 0 && typeof encoding !== "string") throw new TypeError("encoding must be a string");
			if (typeof encoding === "string" && !Buffer$2.isEncoding(encoding)) throw new TypeError("Unknown encoding: " + encoding);
			if (val.length === 1) {
				const code$1 = val.charCodeAt(0);
				if (encoding === "utf8" && code$1 < 128 || encoding === "latin1") val = code$1;
			}
		} else if (typeof val === "number") val = val & 255;
		else if (typeof val === "boolean") val = Number(val);
		if (start < 0 || this.length < start || this.length < end) throw new RangeError("Out of range index");
		if (end <= start) return this;
		start = start >>> 0;
		end = end === void 0 ? this.length : end >>> 0;
		if (!val) val = 0;
		let i$1;
		if (typeof val === "number") for (i$1 = start; i$1 < end; ++i$1) this[i$1] = val;
		else {
			const bytes = Buffer$2.isBuffer(val) ? val : Buffer$2.from(val, encoding);
			const len$1 = bytes.length;
			if (len$1 === 0) throw new TypeError("The value \"" + val + "\" is invalid for argument \"value\"");
			for (i$1 = 0; i$1 < end - start; ++i$1) this[i$1 + start] = bytes[i$1 % len$1];
		}
		return this;
	};
	const errors = {};
	function E(sym, getMessage, Base) {
		errors[sym] = class NodeError extends Base {
			constructor() {
				super();
				Object.defineProperty(this, "message", {
					value: getMessage.apply(this, arguments),
					writable: true,
					configurable: true
				});
				this.name = `${this.name} [${sym}]`;
				this.stack;
				delete this.name;
			}
			get code() {
				return sym;
			}
			set code(value) {
				Object.defineProperty(this, "code", {
					configurable: true,
					enumerable: true,
					value,
					writable: true
				});
			}
			toString() {
				return `${this.name} [${sym}]: ${this.message}`;
			}
		};
	}
	E("ERR_BUFFER_OUT_OF_BOUNDS", function(name) {
		if (name) return `${name} is outside of buffer bounds`;
		return "Attempt to access memory outside buffer bounds";
	}, RangeError);
	E("ERR_INVALID_ARG_TYPE", function(name, actual) {
		return `The "${name}" argument must be of type number. Received type ${typeof actual}`;
	}, TypeError);
	E("ERR_OUT_OF_RANGE", function(str, range, input) {
		let msg = `The value of "${str}" is out of range.`;
		let received = input;
		if (Number.isInteger(input) && Math.abs(input) > 2 ** 32) received = addNumericalSeparator(String(input));
		else if (typeof input === "bigint") {
			received = String(input);
			if (input > BigInt(2) ** BigInt(32) || input < -(BigInt(2) ** BigInt(32))) received = addNumericalSeparator(received);
			received += "n";
		}
		msg += ` It must be ${range}. Received ${received}`;
		return msg;
	}, RangeError);
	function addNumericalSeparator(val) {
		let res = "";
		let i$1 = val.length;
		const start = val[0] === "-" ? 1 : 0;
		for (; i$1 >= start + 4; i$1 -= 3) res = `_${val.slice(i$1 - 3, i$1)}${res}`;
		return `${val.slice(0, i$1)}${res}`;
	}
	function checkBounds(buf, offset, byteLength$2) {
		validateNumber(offset, "offset");
		if (buf[offset] === void 0 || buf[offset + byteLength$2] === void 0) boundsError(offset, buf.length - (byteLength$2 + 1));
	}
	function checkIntBI(value, min, max, buf, offset, byteLength$2) {
		if (value > max || value < min) {
			const n = typeof min === "bigint" ? "n" : "";
			let range;
			if (byteLength$2 > 3) if (min === 0 || min === BigInt(0)) range = `>= 0${n} and < 2${n} ** ${(byteLength$2 + 1) * 8}${n}`;
			else range = `>= -(2${n} ** ${(byteLength$2 + 1) * 8 - 1}${n}) and < 2 ** ${(byteLength$2 + 1) * 8 - 1}${n}`;
			else range = `>= ${min}${n} and <= ${max}${n}`;
			throw new errors.ERR_OUT_OF_RANGE("value", range, value);
		}
		checkBounds(buf, offset, byteLength$2);
	}
	function validateNumber(value, name) {
		if (typeof value !== "number") throw new errors.ERR_INVALID_ARG_TYPE(name, "number", value);
	}
	function boundsError(value, length, type) {
		if (Math.floor(value) !== value) {
			validateNumber(value, type);
			throw new errors.ERR_OUT_OF_RANGE(type || "offset", "an integer", value);
		}
		if (length < 0) throw new errors.ERR_BUFFER_OUT_OF_BOUNDS();
		throw new errors.ERR_OUT_OF_RANGE(type || "offset", `>= ${type ? 1 : 0} and <= ${length}`, value);
	}
	const INVALID_BASE64_RE = /[^+/0-9A-Za-z-_]/g;
	function base64clean(str) {
		str = str.split("=")[0];
		str = str.trim().replace(INVALID_BASE64_RE, "");
		if (str.length < 2) return "";
		while (str.length % 4 !== 0) str = str + "=";
		return str;
	}
	function utf8ToBytes(string, units) {
		units = units || Infinity;
		let codePoint;
		const length = string.length;
		let leadSurrogate = null;
		const bytes = [];
		for (let i$1 = 0; i$1 < length; ++i$1) {
			codePoint = string.charCodeAt(i$1);
			if (codePoint > 55295 && codePoint < 57344) {
				if (!leadSurrogate) {
					if (codePoint > 56319) {
						if ((units -= 3) > -1) bytes.push(239, 191, 189);
						continue;
					} else if (i$1 + 1 === length) {
						if ((units -= 3) > -1) bytes.push(239, 191, 189);
						continue;
					}
					leadSurrogate = codePoint;
					continue;
				}
				if (codePoint < 56320) {
					if ((units -= 3) > -1) bytes.push(239, 191, 189);
					leadSurrogate = codePoint;
					continue;
				}
				codePoint = (leadSurrogate - 55296 << 10 | codePoint - 56320) + 65536;
			} else if (leadSurrogate) {
				if ((units -= 3) > -1) bytes.push(239, 191, 189);
			}
			leadSurrogate = null;
			if (codePoint < 128) {
				if ((units -= 1) < 0) break;
				bytes.push(codePoint);
			} else if (codePoint < 2048) {
				if ((units -= 2) < 0) break;
				bytes.push(codePoint >> 6 | 192, codePoint & 63 | 128);
			} else if (codePoint < 65536) {
				if ((units -= 3) < 0) break;
				bytes.push(codePoint >> 12 | 224, codePoint >> 6 & 63 | 128, codePoint & 63 | 128);
			} else if (codePoint < 1114112) {
				if ((units -= 4) < 0) break;
				bytes.push(codePoint >> 18 | 240, codePoint >> 12 & 63 | 128, codePoint >> 6 & 63 | 128, codePoint & 63 | 128);
			} else throw new Error("Invalid code point");
		}
		return bytes;
	}
	function asciiToBytes(str) {
		const byteArray = [];
		for (let i$1 = 0; i$1 < str.length; ++i$1) byteArray.push(str.charCodeAt(i$1) & 255);
		return byteArray;
	}
	function utf16leToBytes(str, units) {
		let c, hi, lo;
		const byteArray = [];
		for (let i$1 = 0; i$1 < str.length; ++i$1) {
			if ((units -= 2) < 0) break;
			c = str.charCodeAt(i$1);
			hi = c >> 8;
			lo = c % 256;
			byteArray.push(lo);
			byteArray.push(hi);
		}
		return byteArray;
	}
	function base64ToBytes(str) {
		return base64.toByteArray(base64clean(str));
	}
	function blitBuffer(src, dst, offset, length) {
		let i$1;
		for (i$1 = 0; i$1 < length; ++i$1) {
			if (i$1 + offset >= dst.length || i$1 >= src.length) break;
			dst[i$1 + offset] = src[i$1];
		}
		return i$1;
	}
	function isInstance(obj, type) {
		return obj instanceof type || obj != null && obj.constructor != null && obj.constructor.name != null && obj.constructor.name === type.name;
	}
	function numberIsNaN(obj) {
		return obj !== obj;
	}
	const hexSliceLookupTable = (function() {
		const alphabet = "0123456789abcdef";
		const table = new Array(256);
		for (let i$1 = 0; i$1 < 16; ++i$1) {
			const i16 = i$1 * 16;
			for (let j = 0; j < 16; ++j) table[i16 + j] = alphabet[i$1] + alphabet[j];
		}
		return table;
	})();
	function defineBigIntMethod(fn) {
		return typeof BigInt === "undefined" ? BufferBigIntNotDefined : fn;
	}
	function BufferBigIntNotDefined() {
		throw new Error("BigInt not supported");
	}
})(buffer);
var Buffer = buffer.Buffer;
var Blob = buffer.Blob;
var BlobOptions = buffer.BlobOptions;
var Buffer$1 = buffer.Buffer;
var File$1 = buffer.File;
var FileOptions = buffer.FileOptions;
var INSPECT_MAX_BYTES = buffer.INSPECT_MAX_BYTES;
var SlowBuffer = buffer.SlowBuffer;
var TranscodeEncoding = buffer.TranscodeEncoding;
var atob = buffer.atob;
var btoa = buffer.btoa;
var constants = buffer.constants;
var isAscii = buffer.isAscii;
var isUtf8 = buffer.isUtf8;
var kMaxLength = buffer.kMaxLength;
var kStringMaxLength = buffer.kStringMaxLength;
var resolveObjectURL = buffer.resolveObjectURL;
var transcode = buffer.transcode;
const isXmlLike = (name) => /\.xml$|\.rels$/i.test(name);
function sniffEncoding(u8) {
	if (u8.length >= 2) {
		const b0 = u8[0], b1 = u8[1];
		if (b0 === 255 && b1 === 254) return "utf-16le";
		if (b0 === 254 && b1 === 255) return "utf-16be";
	}
	let nul = 0;
	for (let i$1 = 0; i$1 < Math.min(64, u8.length); i$1++) if (u8[i$1] === 0) nul++;
	if (nul > 16) return "utf-16le";
	return "utf-8";
}
function stripBOM(str) {
	return str && str.charCodeAt(0) === 65279 ? str.slice(1) : str;
}
function ensureXmlString(content) {
	if (typeof content === "string") return stripBOM(content);
	let u8 = null;
	if (content && typeof content === "object") {
		if (content instanceof Uint8Array) u8 = content;
		else if (typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(content)) u8 = new Uint8Array(content.buffer, content.byteOffset, content.byteLength);
		else if (ArrayBuffer.isView && ArrayBuffer.isView(content)) u8 = new Uint8Array(content.buffer, content.byteOffset, content.byteLength);
		else if (content.constructor && (content instanceof ArrayBuffer || content.constructor.name === "ArrayBuffer")) u8 = new Uint8Array(content);
	}
	if (!u8) throw new Error("Unsupported content type for XML");
	const enc = sniffEncoding(u8);
	let xml = new TextDecoder(enc).decode(u8);
	xml = stripBOM(xml);
	if (enc !== "utf-8") xml = xml.replace(/(<\?xml\b[^?]*?)\bencoding\s*=\s*["'][^"']*["']/i, "$1encoding=\"UTF-8\"");
	return xml;
}
const MANAGED_PACKAGE_PARTS = [
	{
		zipPath: "word/document.xml",
		contentType: "application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml",
		relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument"
	},
	{
		zipPath: "docProps/core.xml",
		contentType: "application/vnd.openxmlformats-package.core-properties+xml",
		relationshipType: "http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties"
	},
	{
		zipPath: "docProps/app.xml",
		contentType: "application/vnd.openxmlformats-officedocument.extended-properties+xml",
		relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties"
	},
	{
		zipPath: "docProps/custom.xml",
		contentType: "application/vnd.openxmlformats-officedocument.custom-properties+xml",
		relationshipType: "http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties"
	}
];
var import_lib$1 = /* @__PURE__ */ require_rolldown_runtime.__toESM(require_xml_js.require_lib(), 1);
var RELATIONSHIPS_NS = "http://schemas.openxmlformats.org/package/2006/relationships";
function readEntry(path, baseFiles, updatedDocs) {
	if (updatedDocs && Object.prototype.hasOwnProperty.call(updatedDocs, path)) return updatedDocs[path];
	if (!baseFiles) return void 0;
	if (Array.isArray(baseFiles)) return baseFiles.find((f) => f.name === path)?.content;
	return baseFiles[path];
}
function partExistsInPackage(zipPath, baseFiles, updatedDocs) {
	return readEntry(zipPath, baseFiles, updatedDocs) != null;
}
function parseXml(xmlString) {
	try {
		return import_lib$1.xml2js(xmlString, { compact: false });
	} catch {
		return null;
	}
}
function serializeXml(jsObject) {
	return import_lib$1.js2xml(jsObject, { spaces: 0 });
}
function findRootElement(parsed, tagName) {
	return parsed?.elements?.find((el) => {
		if (!el.name) return false;
		return (el.name.includes(":") ? el.name.split(":").pop() : el.name) === tagName;
	});
}
function createEmptyRels() {
	return {
		declaration: { attributes: {
			version: "1.0",
			encoding: "UTF-8",
			standalone: "yes"
		} },
		elements: [{
			type: "element",
			name: "Relationships",
			attributes: { xmlns: RELATIONSHIPS_NS },
			elements: []
		}]
	};
}
function findMaxRId(relsRoot) {
	let max = 0;
	for (const el of relsRoot.elements || []) {
		const id = el.attributes?.Id;
		if (!id) continue;
		const match = id.match(/^rId(\d+)$/);
		if (match) max = Math.max(max, parseInt(match[1], 10));
	}
	return max;
}
function reconcileContentTypes(typesRoot, presentParts) {
	if (!typesRoot.elements) typesRoot.elements = [];
	const managedByPartName = /* @__PURE__ */ new Map();
	for (const entry of MANAGED_PACKAGE_PARTS) managedByPartName.set(`/${entry.zipPath}`, entry);
	const existingOverrides = /* @__PURE__ */ new Map();
	for (let i$1 = 0; i$1 < typesRoot.elements.length; i$1++) {
		const el = typesRoot.elements[i$1];
		if (el.name !== "Override") continue;
		const partName = el.attributes?.PartName;
		if (!partName || !managedByPartName.has(partName)) continue;
		if (!existingOverrides.has(partName)) existingOverrides.set(partName, []);
		existingOverrides.get(partName).push(i$1);
	}
	const indicesToRemove = /* @__PURE__ */ new Set();
	for (const [partName, entry] of managedByPartName) {
		const isPresent = presentParts.has(entry.zipPath);
		const indices = existingOverrides.get(partName) || [];
		if (!isPresent) {
			for (const idx of indices) indicesToRemove.add(idx);
			continue;
		}
		if (indices.length === 0) typesRoot.elements.push({
			type: "element",
			name: "Override",
			attributes: {
				PartName: partName,
				ContentType: entry.contentType
			}
		});
		else {
			typesRoot.elements[indices[0]].attributes.ContentType = entry.contentType;
			for (let i$1 = 1; i$1 < indices.length; i$1++) indicesToRemove.add(indices[i$1]);
		}
	}
	if (indicesToRemove.size > 0) {
		const sorted = [...indicesToRemove].sort((a, b) => b - a);
		for (const idx of sorted) typesRoot.elements.splice(idx, 1);
	}
}
function reconcileRootRels(relsRoot, presentParts) {
	if (!relsRoot.elements) relsRoot.elements = [];
	const managedByType = /* @__PURE__ */ new Map();
	for (const entry of MANAGED_PACKAGE_PARTS) managedByType.set(entry.relationshipType, entry);
	const existingRels = /* @__PURE__ */ new Map();
	for (let i$1 = 0; i$1 < relsRoot.elements.length; i$1++) {
		const el = relsRoot.elements[i$1];
		if (el.name !== "Relationship") continue;
		const type = el.attributes?.Type;
		if (!type || !managedByType.has(type)) continue;
		if (!existingRels.has(type)) existingRels.set(type, []);
		existingRels.get(type).push({
			index: i$1,
			element: el
		});
	}
	const indicesToRemove = /* @__PURE__ */ new Set();
	let maxRId = findMaxRId(relsRoot);
	for (const [relType, entry] of managedByType) {
		const isPresent = presentParts.has(entry.zipPath);
		const existing = existingRels.get(relType) || [];
		if (!isPresent) {
			for (const { index } of existing) indicesToRemove.add(index);
			continue;
		}
		if (existing.length === 0) {
			maxRId++;
			relsRoot.elements.push({
				type: "element",
				name: "Relationship",
				attributes: {
					Id: `rId${maxRId}`,
					Type: relType,
					Target: entry.zipPath
				}
			});
		} else {
			existing[0].element.attributes.Target = entry.zipPath;
			for (let i$1 = 1; i$1 < existing.length; i$1++) indicesToRemove.add(existing[i$1].index);
		}
	}
	if (indicesToRemove.size > 0) {
		const sorted = [...indicesToRemove].sort((a, b) => b - a);
		for (const idx of sorted) relsRoot.elements.splice(idx, 1);
	}
}
function syncPackageMetadata({ baseFiles, updatedDocs }) {
	const presentParts = /* @__PURE__ */ new Set();
	for (const entry of MANAGED_PACKAGE_PARTS) if (partExistsInPackage(entry.zipPath, baseFiles, updatedDocs)) presentParts.add(entry.zipPath);
	const rawContentTypes = readEntry("[Content_Types].xml", baseFiles, updatedDocs);
	if (rawContentTypes == null) throw new Error("syncPackageMetadata: [Content_Types].xml is missing from the package. Cannot safely reconcile package metadata without an existing content types file.");
	const contentTypesParsed = parseXml(rawContentTypes);
	if (!contentTypesParsed) throw new Error("syncPackageMetadata: [Content_Types].xml could not be parsed as valid XML. Cannot safely reconcile package metadata from a malformed content types file.");
	const typesRoot = findRootElement(contentTypesParsed, "Types");
	if (!typesRoot) throw new Error("syncPackageMetadata: [Content_Types].xml does not contain a <Types> root element.");
	reconcileContentTypes(typesRoot, presentParts);
	const rawRels = readEntry("_rels/.rels", baseFiles, updatedDocs);
	let relsParsed;
	if (rawRels == null) relsParsed = createEmptyRels();
	else {
		relsParsed = parseXml(rawRels);
		if (!relsParsed) throw new Error("syncPackageMetadata: _rels/.rels could not be parsed as valid XML. Cannot safely reconcile root relationships from a malformed rels file.");
	}
	let relsRoot = findRootElement(relsParsed, "Relationships");
	if (!relsRoot) {
		relsParsed = createEmptyRels();
		relsRoot = relsParsed.elements[0];
	}
	reconcileRootRels(relsRoot, presentParts);
	return {
		contentTypesXml: serializeXml(contentTypesParsed),
		relsXml: serializeXml(relsParsed)
	};
}
var import_lib = /* @__PURE__ */ require_rolldown_runtime.__toESM(require_xml_js.require_lib(), 1);
var import_jszip_min = /* @__PURE__ */ require_rolldown_runtime.__toESM(require_jszip.require_jszip_min(), 1);
var IMAGE_EXTS = new Set([
	"png",
	"jpg",
	"jpeg",
	"gif",
	"bmp",
	"tiff",
	"tif",
	"emf",
	"wmf",
	"svg",
	"webp"
]);
var MIME_TYPE_FOR_EXT = {
	tif: "tiff",
	jpg: "jpeg"
};
var CUSTOM_XML_ITEM_PROPS_CONTENT_TYPE = "application/vnd.openxmlformats-officedocument.customXmlProperties+xml";
var DocxZipper = class {
	constructor(params = {}) {
		this.debug = params.debug || false;
		this.zip = new import_jszip_min.default();
		this.files = [];
		this.media = {};
		this.mediaFiles = {};
		this.fonts = {};
	}
	async getDocxData(file, isNode = false) {
		const extractedFiles = await this.unzip(file);
		const files = Object.entries(extractedFiles.files);
		for (const [, zipEntry] of files) {
			const name = zipEntry.name;
			if (isXmlLike(name)) {
				const content = ensureXmlString(await zipEntry.async("uint8array"));
				this.files.push({
					name,
					content
				});
			} else if (name.startsWith("word/media") && name !== "word/media/" || zipEntry.name.startsWith("media") && zipEntry.name !== "media/" || name.startsWith("media") && name !== "media/" || name.startsWith("word/embeddings") && name !== "word/embeddings/") if (isNode) {
				const fileBase64 = (await zipEntry.async("nodebuffer")).toString("base64");
				this.mediaFiles[name] = fileBase64;
			} else {
				const fileBase64 = await zipEntry.async("base64");
				let extension = this.getFileExtension(name)?.toLowerCase();
				let detectedType = null;
				if (!IMAGE_EXTS.has(extension) || extension === "tmp") {
					detectedType = require_constants.detectImageType(fileBase64);
					if (detectedType) extension = detectedType;
				}
				if (IMAGE_EXTS.has(extension)) {
					const mimeSubtype = MIME_TYPE_FOR_EXT[extension] || extension;
					this.mediaFiles[name] = `data:image/${mimeSubtype};base64,${fileBase64}`;
					const blob = await zipEntry.async("blob");
					const fileObj = new File([blob], name, { type: blob.type });
					const imageUrl = URL.createObjectURL(fileObj);
					this.media[name] = imageUrl;
				} else this.mediaFiles[name] = fileBase64;
			}
			else if (name.startsWith("word/fonts") && name !== "word/fonts/") {
				const uint8array = await zipEntry.async("uint8array");
				this.fonts[name] = uint8array;
			}
		}
		return this.files;
	}
	getFileExtension(fileName) {
		const fileSplit = fileName.split(".");
		if (fileSplit.length < 2) return null;
		return fileSplit[fileSplit.length - 1];
	}
	async updateContentTypes(docx, media, fromJson, updatedDocs = {}) {
		const additionalPartNames = Object.keys(updatedDocs || {});
		const newMediaTypes = Object.keys(media).map((name) => this.getFileExtension(name)).filter((ext) => ext && IMAGE_EXTS.has(ext));
		const extensionlessMediaOverrides = Object.entries(media).filter(([name]) => !this.getFileExtension(name)).map(([name, value]) => ({
			name,
			contentType: this.#detectImageContentType(value)
		})).filter((entry) => entry.contentType);
		const contentTypesPath = "[Content_Types].xml";
		let contentTypesXml;
		if (fromJson) if (Array.isArray(docx.files)) contentTypesXml = docx.files.find((file) => file.name === contentTypesPath)?.content || "";
		else contentTypesXml = docx.files?.[contentTypesPath] || "";
		else contentTypesXml = await docx.file(contentTypesPath).async("string");
		let typesString = "";
		const defaultMediaTypes = require_constants.getContentTypesFromXml(contentTypesXml);
		const seenTypes = /* @__PURE__ */ new Set();
		for (let type of newMediaTypes) {
			if (defaultMediaTypes.includes(type)) continue;
			if (seenTypes.has(type)) continue;
			const newContentType = `<Default Extension="${type}" ContentType="image/${MIME_TYPE_FOR_EXT[type] || type}"/>`;
			typesString += newContentType;
			seenTypes.add(type);
		}
		const types = JSON.parse(import_lib.xml2json(contentTypesXml, null, 2)).elements?.find((el) => el.name === "Types") || {};
		const hasPartOverride = (partName) => types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === partName);
		for (const { name, contentType } of extensionlessMediaOverrides) {
			const partName = `/${name}`;
			if (hasPartOverride(partName)) continue;
			typesString += `<Override PartName="${partName}" ContentType="${contentType}" />`;
		}
		const hasComments = types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === "/word/comments.xml");
		const hasCommentsExtended = types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === "/word/commentsExtended.xml");
		const hasCommentsIds = types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === "/word/commentsIds.xml");
		const hasCommentsExtensible = types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === "/word/commentsExtensible.xml");
		const hasFile = (filename) => {
			if (updatedDocs && Object.prototype.hasOwnProperty.call(updatedDocs, filename)) return updatedDocs[filename] !== null;
			if (!docx?.files) return false;
			if (!fromJson) return Boolean(docx.files[filename]);
			if (Array.isArray(docx.files)) return docx.files.some((file) => file.name === filename);
			return Boolean(docx.files[filename]);
		};
		if (hasFile("word/comments.xml")) {
			const commentsDef = `<Override PartName="/word/comments.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.comments+xml" />`;
			if (!hasComments) typesString += commentsDef;
		}
		if (hasFile("word/commentsExtended.xml")) {
			const commentsExtendedDef = `<Override PartName="/word/commentsExtended.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtended+xml" />`;
			if (!hasCommentsExtended) typesString += commentsExtendedDef;
		}
		if (hasFile("word/commentsIds.xml")) {
			const commentsIdsDef = `<Override PartName="/word/commentsIds.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.commentsIds+xml" />`;
			if (!hasCommentsIds) typesString += commentsIdsDef;
		}
		if (hasFile("word/commentsExtensible.xml")) {
			const commentsExtendedDef = `<Override PartName="/word/commentsExtensible.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.commentsExtensible+xml" />`;
			if (!hasCommentsExtensible) typesString += commentsExtendedDef;
		}
		const hasFootnotes = types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === "/word/footnotes.xml");
		if (hasFile("word/footnotes.xml")) {
			const footnotesDef = `<Override PartName="/word/footnotes.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footnotes+xml" />`;
			if (!hasFootnotes) typesString += footnotesDef;
		}
		const partNames = new Set(additionalPartNames);
		if (docx?.files) if (fromJson && Array.isArray(docx.files)) docx.files.forEach((file) => partNames.add(file.name));
		else Object.keys(docx.files).forEach((key) => partNames.add(key));
		partNames.forEach((name) => {
			if (!/^customXml\/itemProps\d+\.xml$/i.test(name)) return;
			if (!hasFile(name)) return;
			const partName = `/${name}`;
			if (hasPartOverride(partName)) return;
			typesString += `<Override PartName="${partName}" ContentType="${CUSTOM_XML_ITEM_PROPS_CONTENT_TYPE}" />`;
		});
		partNames.forEach((name) => {
			if (name.includes(".rels")) return;
			if (!name.includes("header") && !name.includes("footer")) return;
			const hasExtensible = types.elements?.some((el) => el.name === "Override" && el.attributes.PartName === `/${name}`);
			const extendedDef = `<Override PartName="/${name}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${name.includes("header") ? "header" : "footer"}+xml"/>`;
			if (!hasExtensible) typesString += extendedDef;
		});
		const staleOverridePartNames = require_constants.COMMENT_FILE_BASENAMES.map((name) => `/word/${name}`).filter((partName) => {
			return !hasFile(partName.slice(1));
		});
		const beginningString = "<Types xmlns=\"http://schemas.openxmlformats.org/package/2006/content-types\">";
		let updatedContentTypesXml = contentTypesXml.replace(beginningString, `${beginningString}${typesString}`);
		for (const partName of staleOverridePartNames) {
			const escapedPartName = partName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
			const overrideRegex = new RegExp(`\\s*<Override[^>]*PartName="${escapedPartName}"[^>]*/>`, "g");
			updatedContentTypesXml = updatedContentTypesXml.replace(overrideRegex, "");
		}
		let relationshipsXml = updatedDocs["word/_rels/document.xml.rels"];
		if (!relationshipsXml) if (fromJson) if (Array.isArray(docx.files)) relationshipsXml = docx.files.find((file) => file.name === "word/_rels/document.xml.rels")?.content;
		else relationshipsXml = docx.files?.["word/_rels/document.xml.rels"];
		else relationshipsXml = await docx.file("word/_rels/document.xml.rels")?.async("string");
		if (relationshipsXml) try {
			(import_lib.xml2js(relationshipsXml, { compact: false }).elements?.find((el) => el.name === "Relationships"))?.elements?.forEach((rel) => {
				const type = rel.attributes?.Type;
				const target = rel.attributes?.Target;
				if (!type || !target) return;
				const isHeader = type.includes("/header");
				const isFooter = type.includes("/footer");
				if (!isHeader && !isFooter) return;
				let sanitizedTarget = target.replace(/^\.\//, "");
				if (sanitizedTarget.startsWith("../")) sanitizedTarget = sanitizedTarget.slice(3);
				if (sanitizedTarget.startsWith("/")) sanitizedTarget = sanitizedTarget.slice(1);
				const partName = sanitizedTarget.startsWith("word/") ? sanitizedTarget : `word/${sanitizedTarget}`;
				partNames.add(partName);
			});
		} catch (error) {
			console.warn("Failed to parse document relationships while updating content types", error);
		}
		partNames.forEach((name) => {
			if (name.includes(".rels")) return;
			if (!name.includes("header") && !name.includes("footer")) return;
			if (updatedContentTypesXml.includes(`PartName="/${name}"`)) return;
			const extendedDef = `<Override PartName="/${name}" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${name.includes("header") ? "header" : "footer"}+xml"/>`;
			updatedContentTypesXml = updatedContentTypesXml.replace("</Types>", `${extendedDef}</Types>`);
		});
		if (fromJson) return updatedContentTypesXml;
		docx.file(contentTypesPath, updatedContentTypesXml);
	}
	async #syncPackageMetadataInZip(zip) {
		const baseForSync = {};
		zip.forEach((path) => {
			baseForSync[path] = "";
		});
		const ctEntry = zip.file("[Content_Types].xml");
		if (ctEntry) baseForSync["[Content_Types].xml"] = await ctEntry.async("string");
		const rlEntry = zip.file("_rels/.rels");
		if (rlEntry) baseForSync["_rels/.rels"] = await rlEntry.async("string");
		const { contentTypesXml, relsXml } = syncPackageMetadata({
			baseFiles: baseForSync,
			updatedDocs: {}
		});
		zip.file("[Content_Types].xml", contentTypesXml);
		zip.file("_rels/.rels", relsXml);
	}
	async unzip(file) {
		return await this.zip.loadAsync(file);
	}
	async updateZip({ docx, updatedDocs, originalDocxFile, media, fonts, isHeadless, compression = "DEFLATE" }) {
		let zip;
		if (originalDocxFile) zip = await this.exportFromOriginalFile(originalDocxFile, updatedDocs, media);
		else zip = await this.exportFromCollaborativeDocx(docx, updatedDocs, media, fonts);
		const exportType = isHeadless ? "nodebuffer" : "blob";
		return await zip.generateAsync({
			type: exportType,
			mimeType: DOCX,
			compression,
			compressionOptions: compression === "DEFLATE" ? { level: 6 } : void 0
		});
	}
	async exportFromCollaborativeDocx(docx, updatedDocs, media, fonts) {
		const zip = new import_jszip_min.default();
		for (const file of docx) {
			const content = file.content;
			zip.file(file.name, content);
		}
		Object.keys(updatedDocs).forEach((key) => {
			if (updatedDocs[key] === null) zip.remove(key);
			else zip.file(key, updatedDocs[key]);
		});
		Object.keys(media).forEach((path) => {
			const value = media[path];
			const binaryData = typeof value === "string" ? require_constants.base64ToUint8Array(value) : value;
			zip.file(path, binaryData);
		});
		for (const [fontName, fontUintArray] of Object.entries(fonts)) zip.file(fontName, fontUintArray);
		await this.updateContentTypes(zip, media, false, updatedDocs);
		await this.#syncPackageMetadataInZip(zip);
		return zip;
	}
	async exportFromOriginalFile(originalDocxFile, updatedDocs, media) {
		const unzippedOriginalDocx = await this.unzip(originalDocxFile);
		const filePromises = [];
		unzippedOriginalDocx.forEach((relativePath, zipEntry) => {
			const promise = zipEntry.async("uint8array").then((u8) => {
				unzippedOriginalDocx.file(zipEntry.name, isXmlLike(zipEntry.name) ? ensureXmlString(u8) : u8);
			});
			filePromises.push(promise);
		});
		await Promise.all(filePromises);
		Object.keys(updatedDocs).forEach((key) => {
			if (updatedDocs[key] === null) unzippedOriginalDocx.remove(key);
			else unzippedOriginalDocx.file(key, updatedDocs[key]);
		});
		Object.keys(media).forEach((path) => {
			unzippedOriginalDocx.file(path, media[path]);
		});
		await this.updateContentTypes(unzippedOriginalDocx, media, false, updatedDocs);
		await this.#syncPackageMetadataInZip(unzippedOriginalDocx);
		return unzippedOriginalDocx;
	}
	#detectImageContentType(value) {
		if (value == null) return null;
		if (typeof value === "string" && value.startsWith("data:image/")) return value.match(/^data:(image\/[a-zA-Z0-9.+-]+);/i)?.[1]?.toLowerCase() || null;
		let detectedType = null;
		if (value instanceof ArrayBuffer) detectedType = require_constants.detectImageType(new Uint8Array(value));
		else if (ArrayBuffer.isView(value)) detectedType = require_constants.detectImageType(new Uint8Array(value.buffer, value.byteOffset, value.byteLength));
		else if (typeof value === "string") detectedType = require_constants.detectImageType(value.startsWith("data:") ? value.split(",", 2)[1] : value);
		if (!detectedType) return null;
		return `image/${MIME_TYPE_FOR_EXT[detectedType] || detectedType}`;
	}
};
var DocxZipper_default = DocxZipper;
Object.defineProperty(exports, "Buffer", {
	enumerable: true,
	get: function() {
		return Buffer;
	}
});
Object.defineProperty(exports, "DOCX", {
	enumerable: true,
	get: function() {
		return DOCX;
	}
});
Object.defineProperty(exports, "DocxZipper_default", {
	enumerable: true,
	get: function() {
		return DocxZipper_default;
	}
});
Object.defineProperty(exports, "HTML", {
	enumerable: true,
	get: function() {
		return HTML;
	}
});
Object.defineProperty(exports, "PDF", {
	enumerable: true,
	get: function() {
		return PDF;
	}
});
Object.defineProperty(exports, "documentTypes", {
	enumerable: true,
	get: function() {
		return documentTypes;
	}
});
Object.defineProperty(exports, "syncPackageMetadata", {
	enumerable: true,
	get: function() {
		return syncPackageMetadata;
	}
});
