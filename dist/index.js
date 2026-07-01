import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
const W = { '100': '100', '200': '200', '300': '300', '400': '400', '500': '500', '600': '600', '700': '700', '800': '800', '900': '900' };
function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
function TextSwapAnimationHero(props) {
    const { rootRef, reducedMotion, phrases = 'Design intentional.\nShip ruthlessly.', holdMs = 1800, transitMs = 480, textColor = '#ffffff', fontSize = 88, maxWidth = 540, textAlign = 'left', lineHeight = 1.1, letterSpacing = -0.02, headingFontFamily = 'Inter', headingFontWeight = '700', transparentBackground = false, bgColor = '#0a0c14', } = props;
    const weight = W[String(headingFontWeight)] ?? '700';
    useHeroReady(props);
    React.useEffect(() => { if (!headingFontFamily || headingFontFamily === 'Inherit')
        return; try {
        loadGoogleFont(headingFontFamily, { weights: ['400', '500', '600', '700', '800', '900'] });
    }
    catch { /* */ } }, [headingFontFamily]);
    const list = React.useMemo(() => String(phrases || '').split('\n').map((l) => l.trim()).filter(Boolean), [phrases]);
    const aRef = React.useRef(null);
    const bRef = React.useRef(null);
    const st = React.useRef({ i: 0, phase: 'hold', acc: 0 });
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion || list.length === 0)
            return;
        const s = st.current;
        s.acc += delta;
        const cur = list[s.i % list.length] ?? '';
        const nxt = list[(s.i + 1) % list.length] ?? '';
        if (s.phase === 'hold') {
            if (aRef.current) {
                aRef.current.textContent = cur;
                aRef.current.style.transform = 'translateY(0)';
                aRef.current.style.opacity = '1';
            }
            if (bRef.current) {
                bRef.current.textContent = nxt;
                bRef.current.style.transform = 'translateY(40px)';
                bRef.current.style.opacity = '0';
            }
            if (s.acc * 1000 >= holdMs) {
                s.phase = 'transit';
                s.acc = 0;
            }
        }
        else {
            const t = Math.min(1, s.acc / (Math.max(0.08, transitMs / 1000)));
            const e = easeOutCubic(t);
            if (aRef.current) {
                aRef.current.style.transform = `translateY(${-e * 40}px)`;
                aRef.current.style.opacity = `${1 - e}`;
            }
            if (bRef.current) {
                bRef.current.style.transform = `translateY(${(1 - e) * 40}px)`;
                bRef.current.style.opacity = `${e}`;
            }
            if (t >= 1) {
                s.i = (s.i + 1) % list.length;
                s.phase = 'hold';
                s.acc = 0;
            }
        }
    });
    const ff = headingFontFamily && headingFontFamily !== 'Inherit' ? `"${headingFontFamily}", system-ui` : 'system-ui';
    const slotStyle = {
        fontFamily: ff,
        fontWeight: weight,
        fontSize: `${Math.max(18, fontSize)}px`,
        color: textColor,
        maxWidth: maxWidth ? `${Math.max(80, Number(maxWidth) || 1080)}px` : 'none',
        lineHeight: Number(lineHeight) || 1.1,
        letterSpacing: `${Number(letterSpacing) || 0}em`,
        textAlign: textAlign,
        whiteSpace: 'normal',
        overflowWrap: 'break-word',
        hyphens: 'auto',
    };
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: { background: transparentBackground ? 'transparent' : bgColor } }), _jsx("crazygl-content", { children: _jsx("div", { className: "crazygl-tsw-wrap", style: { textAlign: textAlign }, children: _jsxs("div", { className: "crazygl-tsw-slot", style: slotStyle, children: [_jsx("div", { ref: aRef, className: "crazygl-tsw-a", children: list[0] ?? '' }), _jsx("div", { ref: bRef, className: "crazygl-tsw-b", children: list[1] ?? list[0] ?? '' })] }) }) })] }));
}
export default function TextSwapAnimation(props) { return _jsx(CrazyGLWrapper, { hero: TextSwapAnimationHero, metadata: metadata, ...props }); }
export { metadata };
