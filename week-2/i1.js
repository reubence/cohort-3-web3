const x = 202
console.log(x);

const bytes_1 = [72, 101, 108, 108, 111]
console.log(bytes_1);

let bytes = new Uint8Array([72, 101, 108, 108, 111]);
console.log(bytes)


// Bytes to ASCII
function bytesToAscii(byteArray){
    return byteArray.map(byte=>String.fromCharCode(byte)).join(" ");
}

const asciiString = bytesToAscii(bytes_1);
console.log(asciiString); // Output: "Hello"


// ASCII to Bytes
function asciiToBytes(asciiString) {
    const byteArray = [];
    for (let i = 0; i < asciiString.length; i++) {
      byteArray.push(asciiString.charCodeAt(i));
    }
    return byteArray;
  }
  
// Example usage:
const ascii = "Hello";
const byteArray = asciiToBytes(ascii);
console.log(byteArray); // Output: [72, 101, 108, 108, 111]

// Uint8Array to ASCII
function uIntBytesToAscii2(byteArray) {
    return new TextDecoder().decode(byteArray);
  }
  
  const asciiString2 = uIntBytesToAscii2(bytes);
  console.log(asciiString2); // Output: "Hello"

// ASCII to Uint8Array
function asciiToUintBytes(asciiString) {
    return new Uint8Array([...asciiString].map(char => char.charCodeAt(0)));
  }
  
const byteArray2 = asciiToUintBytes(ascii);
console.log(byteArray2); // Output: Uint8Array(5) [72, 101, 108, 108, 111]
  

// Array to Hex
function arrayToHex(byteArray){
    let hexString = '';
    for(let i = 0; i < byteArray.length; i++){
        hexString += byteArray[i].toString(16).padStart(2, '0');
    }

    return hexString;
}

const hexString = arrayToHex(bytes)
console.log(hexString);

// Hex to Array
function hexToArray(hexString) {
    const byteArray = new Uint8Array(hexString.length / 2);
    for (let i = 0; i < byteArray.length; i++) {
      byteArray[i] = parseInt(hexString.substr(i * 2, 2), 16);
    }
    return byteArray;
  }
  
// Example usage:
const hex = "48656c6c6f";
const byteArrayFromHex = hexToArray(hex);
console.log(byteArrayFromHex); // Output: Uint8Array(5) [72, 101, 108, 108, 111]


// Base64
const uint8Array = new Uint8Array([72, 101, 108, 108, 111]);
const base64Encoded = Buffer.from(uint8Array).toString("base64");
console.log(base64Encoded);

// Base58
