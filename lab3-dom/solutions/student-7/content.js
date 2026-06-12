'use strict';

const STORAGE_KEY = 'kai_spring_mode';

function isEnabled() {
    return localStorage.getItem(STORAGE_KEY) === 'true';
}

function saveState(state) {
    localStorage.setItem(STORAGE_KEY, state);
}


function applySpringTheme() {

    const wrapper = document.getElementById('page_wrapper');
    const links = document.querySelectorAll('a');
    const headers = document.querySelectorAll('h1, h2, h3');
    const nav = document.querySelector('.header, .menu'); 
    const boxes = document.querySelectorAll('.box, .content, .news');

    if (!wrapper) return;

    wrapper.style.backgroundColor = '#f1f7e9';

    wrapper.style.color = '#2e3d2f';

    links.forEach(a => {
        a.style.color = '#ff80ab';
        a.style.textDecoration = 'none';
    });

    headers.forEach(h => {
        h.style.color = '#4caf50';
        h.style.letterSpacing = '1px';
    });

    boxes.forEach(b => {
        b.style.backgroundColor = '#ffffff';
        b.style.border = '1px solid #c8e6c9';
        b.style.padding = '10px';
        b.style.borderRadius = '10px';
    });

    if (nav) {
        nav.style.backgroundColor = '#dcedc8';
    }

    const firstBox = document.querySelector('.box');
    if (firstBox && firstBox.parentElement) {
        firstBox.parentElement.style.padding = '10px';
    }

    if (wrapper.children.length > 0) {
        wrapper.children[0].style.borderBottom = '2px solid #a5d6a7';
    }
}


function resetTheme() {

    const wrapper = document.getElementById('page_wrapper');
    const all = document.querySelectorAll('*');

    if (!wrapper) return;

    wrapper.style.backgroundColor = '';
    wrapper.style.color = '';

    all.forEach(el => {
        el.style.backgroundColor = '';
        el.style.color = '';
        el.style.border = '';
    });
}


function createButton() {

    if (document.getElementById('kai-spring-btn')) return;

    const btn = document.createElement('div');
    btn.id = 'kai-spring-btn';
    btn.textContent = isEnabled() ? '🌿 SPRING ON' : '🌿 SPRING OFF';

    Object.assign(btn.style, {
        cursor: 'pointer',
        padding: '8px 12px',
        background: '#81c784',
        color: 'white',
        borderRadius: '6px',
        fontSize: '14px',
        position: 'fixed',     
        top: '10px',            
        right: '10px',          
        zIndex: '9999',         
        boxShadow: '0 2px 10px rgba(0,0,0,0.3)'
    });

    btn.addEventListener('click', () => {
        const state = !isEnabled();
        saveState(state);

        if (state) {
            applySpringTheme();
        } else {
            resetTheme();
        }

        btn.textContent = state ? '🌿 SPRING ON' : '🌿 SPRING OFF';
    });

    document.body.appendChild(btn); 
}


function debugDOM() {
    const nav = document.querySelector('.header, .menu');
    if (nav && nav.children.length > 0) {
        console.log('Children count:', nav.children.length);
        console.log('Parent:', nav.parentElement);
    }
}


function init() {

    createButton();

    if (isEnabled()) {
        applySpringTheme();
    }

    debugDOM();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}