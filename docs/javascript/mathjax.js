window.MathJax = {
    tex: {
        inlineMath: [["\\(", "\\)"]],
        displayMath: [["\\[", "\\]"]],
        processEscapes: true,
        processEnvironments: true
    },
    options: {
        ignoreHtmlClasses: ".*|",
        processHtmlClasses: "arithmatex"
    }
};

document$.subscribe(() => {
    MathJax.typesetPromise()
})
