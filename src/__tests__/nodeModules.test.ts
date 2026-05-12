it("package-lock.json doesn't have references to internal Guidewire artifactory", () => {
    /* eslint-disable @typescript-eslint/no-var-requires */
    const fs = require('fs');
    const fileText = fs.readFileSync('./package-lock.json', 'utf8');

    expect(fileText.includes('artifactory.guidewire')).toBe(false);
});
