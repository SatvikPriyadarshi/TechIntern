// Function to check if the first character is an alphabet and the rest of the string can be alphanumeric
const checkValid = (value, fieldName) => {
    const firstChar = value.charAt(0);
    const restOfString = value.slice(1);

    const firstCharRegex = /^[A-Za-z]$/;
    const restOfStringRegex = /^[A-Za-z0-9\s]*$/; 

    if (!firstCharRegex.test(firstChar)) {
        throw new Error(`${fieldName} is invalid. The first character must be an alphabet.`);
    }

    if (!restOfStringRegex.test(restOfString)) {
        throw new Error(`${fieldName} is invalid. Only alphanumeric characters and spaces are allowed after the first character.`);
    }
};

module.exports = checkValid;
