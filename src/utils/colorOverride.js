// This script will automatically fix ALL color classes in your app
document.addEventListener('DOMContentLoaded', function () {
    console.log('Applying global color theme...');

    // Wait a bit for React to render
    setTimeout(() => {
        // Get ALL elements with classes
        const allElements = document.querySelectorAll('*');

        allElements.forEach(element => {
            const classes = element.className;

            if (classes && typeof classes === 'string') {
                let newClasses = classes;

                // Replace OLD color classes with NEW ones
                newClasses = newClasses.replace(/\bbg-purple-600\b/g, 'bg-primary-500');
                newClasses = newClasses.replace(/\bfrom-purple-600\b/g, 'from-primary-500');
                newClasses = newClasses.replace(/\bto-blue-600\b/g, 'to-primary-600');
                newClasses = newClasses.replace(/\bbg-blue-600\b/g, 'bg-primary-500');

                newClasses = newClasses.replace(/\btext-purple-400\b/g, 'text-primary-400');
                newClasses = newClasses.replace(/\btext-purple-500\b/g, 'text-primary-500');

                newClasses = newClasses.replace(/\bbg-gray-900\b/g, 'bg-background-50 or bg-surface-50');
                newClasses = newClasses.replace(/\bbg-gray-800\b/g, 'bg-background-100');

                newClasses = newClasses.replace(/\btext-gray-400\b/g, 'text-text-secondary');
                newClasses = newClasses.replace(/\btext-gray-300\b/g, 'text-text-secondary');

                newClasses = newClasses.replace(/\bborder-gray-700\b/g, 'border-surface-300');
                newClasses = newClasses.replace(/\bborder-gray-800\b/g, 'border-surface-300');

                // Update if changed
                if (newClasses !== classes) {
                    element.className = newClasses;
                }
            }
        });

        console.log('Global color theme applied successfully!');
    }, 1000); // Wait 1 second for React to render
});