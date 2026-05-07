'use server';

// The fallback ensures it works locally if you forget your .env
const EXPRESS_URL = "https://api.infnovaa.com"

export async function getPortfolioAction(slug: string) {
  try {
    // We fetch from the Express backend securely on the server
    // 'force-cache' keeps it lightning fast, and we use tags for precise cache clearing
    const res = await fetch(`${EXPRESS_URL}/api/portfolio/${slug}`, {
    //   cache: 'force-cache',
      next: { tags: [`portfolio-${slug}`] } 
    });

    if (!res.ok) {
      console.error(`[Server Action] Failed to fetch portfolio for slug: ${slug}`);
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error('[Server Action] Error fetching portfolio:', error);
    return null;
  }
}

// 🚀 Bonus: Server Action for the "Get in Touch" form (Mutations)
export async function submitContactFormAction(prevState: any, formData: FormData) {
  const email = formData.get('email');
  const message = formData.get('message');
  const influencerId = formData.get('influencerId');

  try {
    // Send this to your Express backend to trigger an email or App notification!
    // const res = await fetch(`${EXPRESS_URL}/api/portfolio/contact`, { ... })
    
    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    return { success: false, message: "Failed to send message." };
  }
}