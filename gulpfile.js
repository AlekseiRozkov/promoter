'use strict';

import gulp from 'gulp';
import babel from 'gulp-babel';
import del from 'del';
import plumber from 'gulp-plumber';
import * as dartSass from 'sass';
import gulpSass from 'gulp-sass';
const sass = gulpSass(dartSass);
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import uglify from 'gulp-uglify';
import rename from 'gulp-rename';
import posthtml from 'gulp-posthtml';
import include from 'posthtml-include';
import sync from 'browser-sync';

// Clean
export const clean = () => {
    return del('build');
}

// HTML
export const html = () => {
    return gulp.src('src/**/*.html')
        .pipe(plumber({ errorHandler: (err) => {
            console.error(err.message); 
            this.emit('end'); 
        }}))
        .pipe(posthtml([
            include()
        ]))
        .pipe(gulp.dest('build'));
}

// Fonts
export const fonts = () => {
    return gulp.src('src/fonts/*.{woff,woff2}')
        .pipe(gulp.dest('build/fonts'));
}

// CSS
export const css = () => {
    return gulp.src('src/scss/style.scss') // Исправлено на sass
        .pipe(plumber({ errorHandler: (err) => {
            console.error(err.message); 
            this.emit('end'); 
        }}))
        .pipe(sass({
            outputStyle: 'expanded',
            indentWidth: 4,
        }))
        .pipe(postcss([
            autoprefixer()
        ]))
        .pipe(gulp.dest('build/css'))
        .pipe(sync.stream());
}

export const cssVendor = () => {
    return gulp.src('src/scss/vendor/*.css')
        .pipe(gulp.dest('build/css'))
        .pipe(sync.stream());
}


export const images = () => {
    return gulp.src('src/img/**/*.*') 
        .pipe(gulp.dest('build/img'));
}

// JS
export const js = () => {
	return gulp.src('src/js/*.js', { allowEmpty: true })
		 .pipe(plumber())
		 .pipe(babel({
			  presets: ['@babel/preset-env']
		 }))
		 .pipe(gulp.dest('build/js'));
}

export const jsVendor = () => {
    return gulp.src('src/js/vendor/*.js')
        .pipe(gulp.dest('build/js'));
}

// Server
export const server = () => {
    sync.init({
        server: 'build/'
    });
}

export const refresh = (done) => {
    sync.reload();
    done();
}

export const watch = () => {
    gulp.watch('src/**/*.html', { usePolling: true }, gulp.series(html, refresh));
    gulp.watch('src/fonts/*.{woff,woff2}', { usePolling: true }, gulp.series(fonts, refresh));
    gulp.watch('src/scss/**/*.{scss,sass}', { usePolling: true }, gulp.series(css)); // Исправлено на sass
    gulp.watch('src/scss/vendor/*.css', { usePolling: true }, gulp.series(cssVendor)); // Исправлено на sass
    gulp.watch('src/js/*.js', { usePolling: true }, gulp.series(js, refresh));
    gulp.watch('src/js/vendor/*.js', { usePolling: true }, gulp.series(jsVendor, refresh));
    gulp.watch('src/img/**/*.*', { usePolling: true }, gulp.series(images, refresh));
}

// Build
export const build = done => {
    gulp.series(
        clean,
        html,
        fonts,
        css,
        cssVendor,
        images,  
        js,
        jsVendor,
    )(done);
};

// Default
export default gulp.series(
    gulp.parallel(clean),
    gulp.parallel(html, fonts, css, cssVendor, images, js, jsVendor),
    gulp.parallel(watch, server),
);
