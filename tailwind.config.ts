import type {Config} from 'tailwindcss';


const config : Config = {
    content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
    theme: {
        extend: {
            
            colors: {
                alps: 'var(--c-alps)',       
                sun: 'var(--c-sun)',         
                summit: 'var(--c-summit)',   
                tundra: 'var(--c-tundra)',   
                ink: 'var(--c-ink)',         
                stone: 'var(--c-stone)',     
                rule: 'var(--c-rule)',       
                paper: 'var(--c-paper)',     
                moss: 'var(--c-moss)',       
            },


            fontFamily: {
                serif: ['var(--font-lora)', 'Georgia', 'serif'],
                sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
                mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
            },


            fontSize: {
                // Fluid type scale (min, max) – editorial, not timid
                label:   ['clamp(0.6875rem, 0.66rem + 0.1vw, 0.75rem)', { lineHeight: '1.4', letterSpacing: '0.14em' }],
                small:   ['clamp(0.8125rem, 0.79rem + 0.1vw, 0.875rem)', { lineHeight: '1.6' }],
                body:    ['clamp(0.9375rem, 0.91rem + 0.15vw, 1.0625rem)', { lineHeight: '1.65' }],
                lead:    ['clamp(1.125rem, 1rem + 0.5vw, 1.375rem)', { lineHeight: '1.55' }],
                h3:      ['clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)', { lineHeight: '1.15' }],
                h2:      ['clamp(2.5rem, 1.5rem + 4vw, 5.5rem)', { lineHeight: '0.95', letterSpacing: '-0.02em' }],
                h1:      ['clamp(3.5rem, 2rem + 7vw, 9rem)', { lineHeight: '0.9', letterSpacing: '-0.03em' }],
            },


            maxWidth: { 
                page: '1440px' 
            },


            spacing: {
                gutter: 'var(--gutter)',
                margin: 'var(--margin)',
                section: 'var(--section-y)',
            },


            borderColor: { 
                DEFAULT: 'var(--c-rule)'
            },


            transitionTimingFunction: {
                editorial: 'cubic-bezier(0.65, 0, 0.35, 1)',
                out: 'cubic-bezier(0.22, 1, 0.36, 1)',
            },


            transitionDuration: { 
                fast: '200ms', 
                base: '500ms',
                slow: '900ms' 
            },


            screens: { 
                sm: '640px', 
                md: '768px', 
                lg: '1024px', 
                xl: '1280px', 
                '2xl': '1536px' 
            },
        },
    },
    plugins: [],
};
export default config;
