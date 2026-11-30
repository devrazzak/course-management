// Rax DS colors that keep white text readable; the id keeps the color of a card stable
const banners = ['bg-primary', 'bg-secondary', 'bg-primary-hover', 'bg-(--rax-color-blue-950)'];

export function bannerClass(id: number) {
    return banners[id % banners.length];
}
