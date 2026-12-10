/**
 * Tailwind CSS Theme Configuration
 * Brand palette derived from the official CSSA University of Kelaniya logo (#1C2E78)
 */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                cssa: {
                    navy: '#1C2E78',
                    deep: '#121E52',
                    cobalt: '#2B48B8',
                    sky: '#4A6FE3',
                    ice: '#E9EAF2',
                    surface: '#F7F9FC',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
            }
        }
    }
};
