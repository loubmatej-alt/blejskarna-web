// Aktuální hodnoty dodané provozovatelem. Při růstu počtu recenzí stačí upravit tento soubor.
export const googleReviews = {
  rating: "5,0",
  count: "30+",
  url: "https://www.google.com/maps/place/Blejsk%C3%A1rna+%C5%A0TATL,+ru%C4%8Dn%C3%AD+my%C4%8Dka+aut+IBC+Brno/@49.2002312,16.611467,17z/data=!4m8!3m7!1s0x47129517b5809c71:0xe2d9a5956b919a5!8m2!3d49.2002277!4d16.6140419!9m1!1b1!16s%2Fg%2F11xlz15nr5?entry=ttu&g_ep=EgoyMDI2MDgwMi4wIKXMDSoASAFQAw%3D%3D",
} as const;

// Konkrétní citace zobrazíme až po dodání skutečných recenzí a souhlasu s jejich použitím.
export const reviews: Array<{ author: string; text: string; rating: number; sourceUrl: string }> = [];
