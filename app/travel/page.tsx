
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Travel',
    description: 'Places visited and notes from the road.',
};
function Travel() {
    return (
        <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground">
            <span>Travel log coming soon...</span>
        </div>
    )
}

export default Travel
