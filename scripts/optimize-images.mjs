import imagemin from 'imagemin';
import imageminWebp from 'imagemin-webp';
import { rmSync } from 'fs';

const DESTINATION = 'public/images/webp';

(async () => {
    try {
        await rmSync(DESTINATION, { force: true, recursive: true });
    } catch (error) {
        console.error(error);
    }

    await imagemin(['original-images/*.{jpg,png,jpeg}'], {
        destination: DESTINATION,
        plugins: [
            imageminWebp({ quality: 50 })
        ]
    });

    console.log('Images converted to WebP');
})();
