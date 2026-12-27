import Work from './work';
import { Metadata } from 'next';
export const metadata: Metadata = {
    title: 'Work',
    description: 'Building startups and products with a focus on simplicity, utility, and craft.',
};

export default async function WorkPage() {
    return (
        <Work />
    )
}
