var argv = require('minimist')(process.argv.slice(2)),
    showdown = require('showdown'),
    fs = require('fs'),
    path = require('path'),
    yaml = require('js-yaml'),
    puppeteer = require('puppeteer');
/*
i: input filename
f: input folder
b: yaml build file
o: output filename

*/

fs.exists('./temppdf.md', (exists) => {
    if (exists) fs.unlinkSync('./temppdf.md');
});

var build = yaml.safeLoad(fs.readFileSync(argv.b, 'utf8'));
var output = build.title.replace(/ /g, '-') + ".pdf";
if (!!argv.o)
    output = argv.o;

fs.readdir(argv.f, (err, files) => {
    insertHeader();

    files.forEach(file => {
        var title = extractTitle(file);
        fs.appendFileSync('./temppdf.md', '# ' + title + '\n');

        fs.appendFileSync('./temppdf.md', fs.readFileSync(argv.f + "\\" + file));
        fs.appendFileSync('./temppdf.md', '\n');
    });

 



    puppeteer.launch().then(async browser => {
        let page = await browser.newPage()
        await page.goto('data:text/html,' + createHtml(), { waitUntil: 'networkidle2' });
        await page.pdf({
            path: output,
            format: 'Letter',
            margin: {
                top: '1in',
                bottom: '1in',
                left: '.5in',
                right: '.5in'
            }
        })
        browser.close()
    });
})


function extractTitle(filename) {
    var reg = /\d{2,}_(.*)\.md/;
    var found = filename.match(reg);

    var cleaned = found[1].replace(/-/g, " ");
    return cleaned;
}

function insertHeader() {
    fs.appendFileSync('./temppdf.md', '<h1 id="title">' + build.title + '</h1>\n');
    fs.appendFileSync('./temppdf.md', '<div id="titlemeta">' +
        '<span id="subtitle">' + build.subtitle + '</span><br />' + 
        '<span id="version">Version: ' + build.version + '</span>' +
        '</div>\n');
}

function createHtml() {
    var converter = new showdown.Converter();
    converter.setFlavor('github');
    var html = `
        <!DOCTYPE html>
        <html>
            <head>
                <style>
        ` +
        fs.readFileSync(path.join(__dirname, '/styles/default.css')).toString('utf8') +
        `
                </style>
            </head>
            <body>
        ` +
        converter.makeHtml(fs.readFileSync('./temppdf.md', 'utf8')) +
        `    
            </body>
        </html>
        `;
    
    return html;
}