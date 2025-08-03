const { src, task, dest, watch } = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const browserSync = require('browser-sync').create();
const cssnano = require('cssnano');
const rename = require('gulp-rename');
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer'); 
const csscomb = require('gulp-csscomb' )

const PATH = {
    scssFolder: './assets/scss',
    scssRoot: './assets/scss/style.scss',
    scssAllFiles: './assets/scss/**/*.scss',
    cssFolder: './assets/css',
    htmlFiles: './**/*.html',
    jsFiles: './assets/js/**/*.js'
};


const PLUGINS = [
    autoprefixer({ overrideBrowserslist: ['last 5 versions', '> 1%'], cascade: true })
];

function scss() {
    return src(PATH.scssRoot)
        .pipe(sass()).on('error', sass.logError)
        .pipe(postcss(PLUGINS)) 
        .pipe(dest(PATH.cssFolder))
        .pipe(browserSync.stream());
}

function scssMin() {
    const pluginsExtended = PLUGINS.concat([cssnano({
        preset: 'default'
    })]);

    return src(PATH.scssRoot)
        .pipe(sass()).on('error', sass.logError)
        .pipe(postcss(pluginsExtended)) 
        .pipe(rename({ suffix: '.min' }))
        .pipe(dest(PATH.cssFolder));
}

function scssComb() {
    return src(PATH.scssAllFiles)
    .pipe(cssComb())
    .pipe(dest(PATH.scssFolder))
}

function watchFiles() {
    browserSync.init({
        server: {
            baseDir: './'
        }
    });
    
    watch(PATH.scssAllFiles, scss);
    watch(PATH.htmlFiles, browserSync.reload);
    watch(PATH.jsFiles, browserSync.reload);
}

task('scss', scss);
task('watch', watchFiles);
task('min', scssMin);
task('comb', scssComb)
