import {
  BagItem,
  OrderRecord,
  Product,
  SavedAddress,
  SavedPaymentMethod,
  WishlistItem,
} from '../types';

export const EDITORIAL_IMAGES = {
  hero: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlV0civELrMydTEMHWYxU3QOUD_kk70gKf4JpAkYsYQfmLimxpFrawJCLtQYFH8kYNj7-zt8invH8YTcToN3XpkIsPeijgheCnXNBTvALxXG2ftx0QG3BdiXVq6jRbNvdnCNdgew5k69OAQJZHWRIHeQ_LF_WGVpAzTyUsJ8oOJsnODf-MHjDjcaMIoqRXNEgaepEw7pCffoy0_bxFkxAjqlmWOeSuemWjfyWgs08',
  journal:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDMZfgsA04k8ESR9jg-GuQiJMYpYqJI0XaCJ0y7IrHylNetie6ZzNEXVUmrYVOhDSiKzBxhu-3JaK20QYIhDJiOnwR-kkjcSIbcB_ircTU13QmPafhme_3EbR88MVkjzGPBfaxb5KlPjf0WJkgEWiJeXTQVZ6XfrPGrGc1hE502h56DRUBsmQnwUWDsEBDBA-lXMsc1pezoa4FzmvzuLgIPucT9jHw70rSJUmLgWro',
  authPortrait:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBro350Xfi1h93tpL1puog2JZAZiPAeezwgVvHWXVSXxNfqQXyQLx5YMz6i9HBWtJ6R55_DIVTK1wgofEHaoipnzAF_7Ft_Lf62bubCnzs1TkNZL0PjSeFUU9RQaFGzY1u7q9tHfAeAc2MRqBBhc9xHhfHcZ0p0MO-EBDWpRCrjMPkYUqeqY-ULPrxQYDOnccRp3MQv7aTAPUcgmuzMXTWWH-X-bKaz7_aCW1V5ZXs',
};

export const PRODUCTS: Product[] = [
  {
    id: 'structured-wool-trench',
    title: 'Structured Wool Trench',
    category: 'outerwear',
    categoryLabel: 'Tailoring',
    price: 890,
    description:
      'Cut from dense Italian virgin wool with an architectural A-line silhouette. Features a sharp notched lapel, concealed horn button placket, and a removable tonal waist belt for versatile styling.',
    composition:
      '100% Virgin Wool; Lining: 100% Cupro. Double-breasted storm flap, welt pockets, buttoned cuffs, and back walking vent. Dry clean only. Made in Italy.',
    fitNotes:
      'Designed for a relaxed, tailored fit with structured shoulders. Model is 178cm / 5\'10" and wears size S. Take your normal size.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlOoJteCVGKBn1h2jEukGy01Baq6nxakjRca5Kt0__1Hs8gyAWiSbgvpg3sGX0vOJsRDPqX945nZFhEjKvpbadzlh39te1324yWyMkcVF2b3qhunh0obG6DZB_F8uaUaW3gpMAJ6H0jjTmBQ3hQxLxNSlKf7IlsFxo8mwQVTSG4jT87EMYS3cpn2T07nWexBeSCEJRMpCMwuJ-ERfe3ecUjm0LND8dV6XItWxaGPQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAivwophBtE6xM5XTwdXiggwOi961d49sqtjh-7_YsdXQmtafEwmYm75nOanDn9_E1Tg4I2AJEZvFAmZ8UlXyscuo_uechEG_i_8MUB2OdYJdJZLMBhgnFhXq2kQ7w0tF49lkVttX9mWjYTBcH6slf3RWbOPMiNLgv1uoGY_eHIpaujd1vzYwvHKILRqTSIsY8EfTRz8UAqfW0B2uESANZZmsMyQQmQtPPpsAKxtLk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBssd9mdAfVdexUvviEYi617HkmPpxUtyDSQMPjGcqUiSlfSsHTxLqdDHn9ErK8xYZZFcyLScl1QK3azaUIYH64AvD0oBOzhQAVjgG8NwMDodd-P2t6MjAqdilmRA5hG1mnKDQBi_ok8bckNhGFC0NwIesV0eErsg12K4AQ6i4kwYToVir4ZWJbExSW4Dz0fwtXCAlMO5t-C1i8dglK8LKRh2LybSYw9M3S3Gyqhzw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD-SWUl3ABB6S9fI1Qmx7NDdkF_NBATfjF2gg_Mv7ZB7yklKZ8i4-Eq2aKavyDnzPGvJhbWhVDHGtIMQ7pcNu6e424OfzQSS8swKph20ASdolXwsz4bM8ioes4PL8O1pUHePPAyzER5_ilg2MO2S09U926z44juRkR7FCio0o_8VgShrZsnvZgBlbaZiAAdoAvxEgo3i1mxEBoK2d3PW3KBlylwqcYqUuTXkIMTpVY',
    ],
    colors: [
      { name: 'Obsidian Black', hex: '#000000' },
      { name: 'Chalk', hex: '#ffffff' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNewArrival: true,
  },
  {
    id: 'bias-cut-silk-midi-dress',
    title: 'Bias-Cut Silk Midi Dress',
    category: 'dresses',
    categoryLabel: 'Dresses',
    price: 620,
    description:
      'Cut on the bias from heavyweight mulberry silk satin for an effortless liquid drape. Delicate rouleau straps frame an understated scoop neckline.',
    composition:
      '100% Mulberry Silk Satin (30 momme). Unlined French seams throughout. Dry clean only. Made in France.',
    fitNotes:
      'Fluid bias cut skims the silhouette naturally. Model wears size S. Between sizes, take the smaller size.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAD02_s69DVRYIrd7LlNIYdPFbolJns63c3EMOav3tC_-KpY7YMCOiF0g5tk1hid1UUr7Y40eQmBovQ0jqx1eiwmdNKOVoLpio4uslJzB-PCQklfXwupp4YCmFUwxbHn7XtuoFvrKU55ByJHYlljXD7gzSgezaDET8BySZtRVDFOLePR3OmSCOiZ5tAWKbheKpiLDQsAPqGBleGZKjzVU21eVs4pDKw-pZ1BnbQnJ4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdWklfYXZ9-x6S0eQBKwpbBJpDL9sBByOS1Ss2OfXAt0NN_yjIwQDonvOoWi1J7PGPTbh5vfIjNh9fn_3nDX0GUWoRTQWfUcSSW1TckGrSSshYg_dzGcsqCq64gWC-ucq5yDyxwxWoir6Bq9LpKY2m0xgK0hgAk3Bd3Mr91vVdzy5C_raEn1YHqbcN8yKxqHoDvHIbJnNDHErvUu8i-5wqRax9RE3GKI5tfCalcOk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-5yzVKCSKrdnHRHKOBSkfsM45uQgA8ECZqZJ_DCSYsz9YQJyMkOu1yRmQiNe1Zb_aycmVztrMFkPChnkfZf0hzB5N5ffmZWYQVE5md85nC-8U4yo62zesE6EP45csXSEaFBQ0mYlRuOdPPhJeJeED2kdLfD562KQF9wYn1-o--aoQvBN3ajG2NtQScXkS5cslFJ9c5n6oS8DI-Jku20YtsNtHEmVmOC1_2RGmyxs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYMsCuq7hM9jFoX2wKvmEUwleS0QU9z7Yv1E6TKPpjSJzIeRligULSshOPrmrS9PlQ377XGjkdrC5Nbha_QPcbpi3Xp0VMSpQ2WNyUT4QFvC4hwEHUitLuGKWWxwv_V2Jae40MmwZzVQURijYhB-QBV8cakmjg-NDbeKw4hvbpVZZ2ZUBIDvd3u3vf9w_ikNaudGemK1x1oICUR-A2al6PTi2JJM902gShBMYnwpo',
    ],
    colors: [
      { name: 'Noir', hex: '#000000' },
      { name: 'Ivory', hex: '#ffffff' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['L'],
    isNewArrival: true,
  },
  {
    id: 'ribbed-cashmere-turtleneck',
    title: 'Ribbed Cashmere Turtleneck',
    category: 'knitwear',
    categoryLabel: 'Knitwear',
    price: 440,
    description:
      'Knitted from Grade-A Inner Mongolian cashmere in a tactile vertical rib. Elongated sleeves and a softly folded high collar anchor cold-weather layering.',
    composition:
      '100% Cashmere (12-gauge double rib). Hand wash cold or dry clean. Crafted in Scotland.',
    fitNotes:
      'Close-to-body fit with natural rib stretch. Take your usual size for sleek layering.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpP_hfZdiZ_PXRtUBdOfK6ZI0k9JSxn5PCeLhYATF5v7HPv5RKac_dPlX6_yQFKfF-iH4RN9ofDHsgvsO3WWOc9M2NAVQC6SW7b3HDHsF9pWXwaTDd-8b1Ppgu3kLIWjTaDOWvpw0hrZbgdYgmP8JurZr2ckRuqVMFLZjSKYyt2MNQosak_AUij1bcrbrKQZ8P5dSgeDZvQi2xl5ZApTRUhxkcPcqd74T534J3Hb8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBtpPGGkOGVijo84o8LlAToxRUwl6GT-P_aHG-TSB0p5_4_XV9qRwXbf587ifwavzfAdVDxMSf8Cp5Iy9K2S-yjkzjM1SFyHVR4oCDeqTLAALFqffPSPgahVjwTafSZFfTBhqjalb7tq4VYpvPxdOgQKEdXrNVHW_uJ8e3ePr3ihc_HTps4c7WLjU5BH33s5I6NZyT0GDeFENJ1iCxQhOy2kzkLjqQiz4gpOtej1jo',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC4g0cRTMnAIB3nNhuqwYF_1hWxurEwSaNSTIWOQSBdoh1IP0dNwVl6yV3YMNnqhaWLKEqzhT8AyV4Isb5OHeENKBjhmFu9f-lG9dCjpqWNzUCR_L_lYxxw1q30RCvT9lj9xX_q2i03GPt8jYvvSFBLFwqI5fBn6nUNh9pQ9MVcYMDHNUavfJ60cj1jjF9QOYPQz8NSZgu8rf0F3NL6L0oC_acUpuHCDvpA-J1PgVs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjkH355w1rhl_qFPpEiIU-0lNic0ReOfEAyf9xni0j0BMdKRKvjXpducXUzHN_6qfk3yIgIA01NdRdhlnuXDDF6xZ1W8-uSu8UI4IioTz8kRgMRdjS3BedO2N0qnonxQVuGFhOt-wq9_cwL_eT1g66ZSpFmeDzUSsoHQ6lzU7czUv_WfD9h3trGbMN47Z5P4dCXTXzlsL3-7hqmckgWF3kvUETxzuDs2lqe8Zw3B8',
    ],
    colors: [
      { name: 'Noir', hex: '#000000' },
      { name: 'Slate', hex: '#5e5e5e' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNewArrival: true,
  },
  {
    id: 'tailored-wide-leg-trouser',
    title: 'Tailored Wide-Leg Trouser',
    category: 'tailoring',
    categoryLabel: 'Tailoring',
    price: 480,
    description:
      'High-waisted wide-leg trousers sculpted from breathable tropical worsted wool. Crisp front pressed creases elongate the leg line with architectural poise.',
    composition:
      '100% Virgin Wool; Pocket Lining: 100% Cotton. Concealed hook-and-bar closure. Made in Portugal.',
    fitNotes:
      'High-rise tailored waist with a full, floor-grazing wide leg. Model is 178cm and wears FR 36 / S.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDr90aHTf8pxge3GROq11bq8WsrpoihHbeVFxXnJiGeAd_vFqm6V2nFv5uvL7e_NENotPJ0OToPQxq3nxSJGfXt7UtBtc746PZbvdBFtffMiE2TKER1U3-3poDhqpTKQWEASa60w6m-bHOPu7pZbuNMxmI3B3cUwOVOi24OinnZ2DI89DEkdI4OZ7Iuj15HbhG3wuGgkxUnYU_ni8rljO1FoXsdgeQBMjTjT6DPIyk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCDljACb7HlRWzn17YjnzvJgdpDXqlIVn27g7EKwiWtXawsehi2g92xCCHv_JpemJWxVuXO2qb8ZoVqIuQ1SI3MtinkUrtiDWEjokO6Xd5gnI7rwGNdW75pywc_tFKaZMs6nfB-XOh_90jM9RguvqcoVZR4OP0_bi-7SFu1Km-twV_wwsQTKlEagaQKpognRDfKCyXFupyxTsFCaBrEVB3e48ZOMGiV_0Wk1Rh04vE',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAXEYsOLOG1SrJn08bCwUnjAloz9cfsxDYbjKun0BtJi_PtqdFX4qn2IWbVXmFFKa2Nz84GwQK_aocIssEmWPjT4NHF4UPRHNMUwaa4uulfReFR1mJhwybQGLQmjk1H4lNP7EUeHPNw-Zik5zvdaHXrkca2Y-xo1w00lhNd22I2xibTMNq6HdMf6Jp6BajsY3dWP1zk9oc8vLsgRpPp2pvdDOaqhoKmCrpNIVA7hN0',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuANikE0NhMvBhzVXRMjPdy5rm_bMDAwowJF9pmDxp3pEB_VZ76N4hdLFeM03DN3E7BcEeekU7HAzpaVKxM69gH1XsVw4_ICeBGHZuq1oOLodYHSk-IKAvEJrCarYkESG_aqx9-A-SYzO3vBHJYszC__BvHnRtcCeu_gESqvEwAdZqntq937SiaNxwhZbUFn6N3L0gdUNSV9dmLt0M8OPS1Xd36nNSuYVYzWgCDzfQg',
    ],
    colors: [{ name: 'Noir', hex: '#000000' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'architectural-wool-blazer',
    title: 'Architectural Wool Blazer',
    category: 'tailoring',
    categoryLabel: 'Tailoring',
    price: 750,
    description:
      'Single-breasted oversized blazer constructed with structured shoulder pads and hand-finished peak lapels. Fully canvassed chest piece preserves crisp geometry.',
    composition:
      '100% Virgin Barathea Wool; Lining: 100% Bemberg Cupro. Horn buttons. Dry clean only. Made in Italy.',
    fitNotes:
      'Boxy architectural cut through the torso. Take your true size for the intended oversized proportion.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBbYgKA2G2pGhzO9s3viWgX4zXEvumEq722N5CNy1k__8kbtAJ2WlOy3cx6B5gmoKx1C3fT8gOA713Trcz4opszSqmbnEpEzM2vhEJtxVh_RXyrdhwoEOcl8PtJANHBY2r55j5WaVSOL5FxWmUctc5pCZX8GXPwHsmlQL77sGQtchN759GGZ7YFTaRKt0xXXNrnAu94o4s9Tzi4EaitQ2QYfL0O3QQ_OYFii0zsdwg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlp5EMfauy2-g7EN3JnPiv40FgmZlIl8iVrBOYxq5A4H-A7oNgI4Zu1HlvqpoT1UY63Reeww9KJkBNlE2gzDcGY5H-LH9y-noI6XF1u0mgbMo7V7Te-r0DsmszBjWxFXk27YhYl-JV5NsRUMYwQ6Q4y_lRRkzgg8HaZ9_dUINwrlh4yVhZ1kHosGsdgKUN9qVr6YColP0dl8HK3O8dt2e8Q5L16FkU-TrTMDuOaOA',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxYrHKc8u8vyas6GTrkj0VXaKH69tyY_14OcYxRCoaFUigvtJ8860wOny8LtDU-eb8Z_YjBw5aLoH_QexeHsxp83sjiO4W6wVxa2fM8btAAzspT4W1VInnahGG7d7GlVEVLuFS5kdY-RclpxFRvRDnHH5oMQlEtWjdrgNZAfeF4mVRGMRJ_l2BbkVv5Jc9j4tUWNsAxHiamKQlUMEkb6sQDiuRPW_pzluzsJMES2E',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzhmdDnqb9iEXH-OmezFNWOPCL8NhgwUDBaR-umNpDfpqfKn5_BD7GKG7foQyE7UeDI123jbPYfaR0IKLZxJaWwOwx77uso0U04Ys5OrYxrZFs4Ei3dcA53PK8SYjK27e0ZIg_IYr2pKagFwZ5V6W2cotZMVjyvdnVLrba3DDQVNqVb2mW2dUgkl4ZtdYnSlxT-Xnco622w-f7P0msRy6xtiaQ4pQKLccNaSjBhMQ',
    ],
    colors: [{ name: 'Obsidian Black', hex: '#000000' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNewArrival: true,
  },
  {
    id: 'asymmetric-crepe-gown',
    title: 'Asymmetric Crepe Gown',
    category: 'dresses',
    categoryLabel: 'Dresses',
    price: 980,
    description:
      'Floor-sweeping evening column sculpted in heavy matte triacetate crepe with an asymmetric draped neckline and subtle side slit.',
    composition:
      '78% Triacetate, 22% Recycled Polyester; Partial Silk Habotai Lining. Invisible side zip. Made in France.',
    fitNotes:
      'Contoured through the shoulder and hip with fluid movement below the knee. True to size.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCz8rvEgApaR8101OjTHfWVBvUpDuOs5bPOy6PeaIgDVLSH3F8vLVQA25yVSH4XIO6By5l5vay_6hFFXtI_vg5GSKEdDVKo7cwpKqlXaDYj6TJZkjOteHgsMNVTECt6gwT9obRQz9oEorj_6COTeimdDKNL_C4Y8j9CM0Mp2tQql8-yB3pQYw_RBtw7_rLvRXff6-Z_OibJ7xxoNI5DtKJxpuSUpcAgaa2f6-k8k-k',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-5yzVKCSKrdnHRHKOBSkfsM45uQgA8ECZqZJ_DCSYsz9YQJyMkOu1yRmQiNe1Zb_aycmVztrMFkPChnkfZf0hzB5N5ffmZWYQVE5md85nC-8U4yo62zesE6EP45csXSEaFBQ0mYlRuOdPPhJeJeED2kdLfD562KQF9wYn1-o--aoQvBN3ajG2NtQScXkS5cslFJ9c5n6oS8DI-Jku20YtsNtHEmVmOC1_2RGmyxs',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAD02_s69DVRYIrd7LlNIYdPFbolJns63c3EMOav3tC_-KpY7YMCOiF0g5tk1hid1UUr7Y40eQmBovQ0jqx1eiwmdNKOVoLpio4uslJzB-PCQklfXwupp4YCmFUwxbHn7XtuoFvrKU55ByJHYlljXD7gzSgezaDET8BySZtRVDFOLePR3OmSCOiZ5tAWKbheKpiLDQsAPqGBleGZKjzVU21eVs4pDKw-pZ1BnbQnJ4',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCYMsCuq7hM9jFoX2wKvmEUwleS0QU9z7Yv1E6TKPpjSJzIeRligULSshOPrmrS9PlQ377XGjkdrC5Nbha_QPcbpi3Xp0VMSpQ2WNyUT4QFvC4hwEHUitLuGKWWxwv_V2Jae40MmwZzVQURijYhB-QBV8cakmjg-NDbeKw4hvbpVZZ2ZUBIDvd3u3vf9w_ikNaudGemK1x1oICUR-A2al6PTi2JJM902gShBMYnwpo',
    ],
    colors: [{ name: 'Noir', hex: '#000000' }],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'belted-cashmere-wrap-coat',
    title: 'Belted Cashmere Wrap Coat',
    category: 'outerwear',
    categoryLabel: 'Outerwear',
    price: 1250,
    description:
      'Double-faced pure cashmere wrap coat hand-stitched without interior lining for weightless warmth and fluid movement.',
    composition:
      '100% Double-Faced Cashmere. Unlined hand-finished seams, self-tie belt, deep patch pockets. Dry clean only.',
    fitNotes:
      'Generous wrap silhouette accommodates knitwear underneath. Take your normal size.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC38kc7p96UIHsV5inpqd71p3HLAfbcQJj6r5wqomSwx-iIcZ1C_8JKvrUkZln8WNs0ZhroX-VggRN-tTDFJy6McC7et25L3bN98cN39Ak9ZL-eQCyAYj2rv2PGvu7OvtlNoXp-2RtkUzHZE7bDOlQgfprZa5asQLNmqcmS_9I8ImaN4Z0GPD3ZNXFC5-c_1nFZZAYnsWvExtiM1ceqUlUCdaVN_k6Pj7m3u7Ii80c',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDdHKyayv91faQBN5uhIrHZkel-yD2RtKLDCDSQvSZkIvGmOIeXGM3XBNoo2LjrxrRjBjhC5jF8V-rfRLBKs2fN_wlgSbbeROJzDX2tVm9-JkFI-9B62NmBj57M63EV-JDlUjIb0uyXICZMQ9EYqedrYK1GFYqigQEtpo7fj5tV0nKQQRZKOIloretKbpKnbbrXB8djYeUmlnlMWQRVBtjHlVFH7yv5K6dtWg5nVRU',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuANikE0NhMvBhzVXRMjPdy5rm_bMDAwowJF9pmDxp3pEB_VZ76N4hdLFeM03DN3E7BcEeekU7HAzpaVKxM69gH1XsVw4_ICeBGHZuq1oOLodYHSk-IKAvEJrCarYkESG_aqx9-A-SYzO3vBHJYszC__BvHnRtcCeu_gESqvEwAdZqntq937SiaNxwhZbUFn6N3L0gdUNSV9dmLt0M8OPS1Xd36nNSuYVYzWgCDzfQg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlOoJteCVGKBn1h2jEukGy01Baq6nxakjRca5Kt0__1Hs8gyAWiSbgvpg3sGX0vOJsRDPqX945nZFhEjKvpbadzlh39te1324yWyMkcVF2b3qhunh0obG6DZB_F8uaUaW3gpMAJ6H0jjTmBQ3hQxLxNSlKf7IlsFxo8mwQVTSG4jT87EMYS3cpn2T07nWexBeSCEJRMpCMwuJ-ERfe3ecUjm0LND8dV6XItWxaGPQ',
    ],
    colors: [
      { name: 'Noir', hex: '#000000' },
      { name: 'Charcoal', hex: '#5e5e5e' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    isNewArrival: true,
  },
  {
    id: 'fine-merino-cardigan',
    title: 'Fine Merino Cardigan',
    category: 'knitwear',
    categoryLabel: 'Knitwear',
    price: 360,
    description:
      'Ultra-fine extra-long staple merino wool cardigan fastened with genuine matte horn buttons. Clean crewneck profile built for tonal layering.',
    composition:
      '100% Extra-Fine Merino Wool. Natural horn buttons, ribbed trim. Hand wash cold flat dry.',
    fitNotes:
      'Slim, structured knit silhouette. Size up for a relaxed drape.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBVV_fb5MpplFvaCFaT_uzaWiAFqDgzS1iozYSp_8ySMrTrIthFrVPSh2s1e0y7plmaglr0t5UVaTnXQQkRs7esF8iEDPwo34XH6aoaixS8y9OKuSPh0N9DnslECy4hZVhHgiv-kZZtDtjZbHetCY4taHbUbefiQwCy6cS1nWyEA9Bb5X5q2z4Dc7S6U1ObTv9Z-KtNUTzOY8kqe1JJz_lEmBQ7IjD-9pfzrBOEf90',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeRJCYVBe5RFSJDMvF0HsgWMyTSNZhIHeI1xwW_mUdPYiS-9oE1NPws-geh68RF7Zzc4GEc4u8OXGUaBvWtlhbP7WGhKdfcMLIXtNYV25MaHwXF0VbQliMVE_Ly8FauJyHcinrDrL-92JzefHtRZ6_Ll-CSud9s4UkuhtezXT5s1dX6Hb2ZmfjMu6HV340jshKicFYYE_JxXrhHxDEZiq85ZNv6QXpR21w9t6td-I',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjkH355w1rhl_qFPpEiIU-0lNic0ReOfEAyf9xni0j0BMdKRKvjXpducXUzHN_6qfk3yIgIA01NdRdhlnuXDDF6xZ1W8-uSu8UI4IioTz8kRgMRdjS3BedO2N0qnonxQVuGFhOt-wq9_cwL_eT1g66ZSpFmeDzUSsoHQ6lzU7czUv_WfD9h3trGbMN47Z5P4dCXTXzlsL3-7hqmckgWF3kvUETxzuDs2lqe8Zw3B8',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBpP_hfZdiZ_PXRtUBdOfK6ZI0k9JSxn5PCeLhYATF5v7HPv5RKac_dPlX6_yQFKfF-iH4RN9ofDHsgvsO3WWOc9M2NAVQC6SW7b3HDHsF9pWXwaTDd-8b1Ppgu3kLIWjTaDOWvpw0hrZbgdYgmP8JurZr2ckRuqVMFLZjSKYyt2MNQosak_AUij1bcrbrKQZ8P5dSgeDZvQi2xl5ZApTRUhxkcPcqd74T534J3Hb8',
    ],
    colors: [
      { name: 'Noir', hex: '#000000' },
      { name: 'Chalk', hex: '#ffffff' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    unavailableSizes: ['XS'],
  },
];

export const ACCESSORY_LOOK_ITEMS: Product[] = [
  {
    id: 'sculpted-leather-ankle-boots',
    title: 'Sculpted Leather Ankle Boots',
    category: 'tailoring',
    categoryLabel: 'Footwear',
    price: 650,
    description:
      'Architectural square-toe ankle boots crafted from supple Italian box calfskin with a stacked leather block heel and concealed side zip.',
    composition:
      'Upper: 100% Calfskin Leather; Sole: 100% Leather with Vibram heel tap. Handcrafted in Italy.',
    fitNotes: 'True to European sizing. Narrow through the ankle.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCIVkxF3y9FZKGtYGkMacgHvngPseUqysN2q5Qdhjja0zJ3fTS1_Zj2AKwAdTw3VccdvLJPlXAfWPmz4K6p4zeg1e5PYcb5yDWP1EmxoGsboOwPSmcSqR52YimUVYRWrO34iQq5GbxB1e2rUNzeuGBgPWz-qEH4pWUaSpCj_HNf3TWErXEsTrSOWLHKXVi3Dup8bkrLoQ3RejVhdc_YbSj5oZbxEZZ_uxXFLpxXmsM',
    ],
    colors: [{ name: 'Obsidian Black', hex: '#000000' }],
    sizes: ['36', '37', '38', '39', '40'],
  },
  {
    id: 'architectural-leather-tote',
    title: 'Architectural Leather Tote',
    category: 'tailoring',
    categoryLabel: 'Leather Goods',
    price: 790,
    description:
      'Structured box-calf leather shoulder tote defined by clean geometric gussets, brushed palladium clasp hardware, and bonded suede interior.',
    composition:
      '100% Full-Grain Box Calfskin; Lining: Bonded Calf Suede. Made in Spain.',
    fitNotes: 'Dimensions: 36cm W × 28cm H × 14cm D. Fits a 14-inch laptop.',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsnCepOpZbMvRTWc6EJ4wiiq1pzT0ypSh1696SRidqesNvIaQ1daeAJIuMhEh24bgO67pdSvxm2p5vhN6TaAi1GPf8PK5SXszTNlH1djAF3goWvCtzvNy10r4kxmfZEf4n6ezySj60K4nEwM34_BIB2d81a2-hmQMTk0se1zT663rJ5yq5GshZHEaFcx0yhT0CTD6BOKLcZIy7SLFS8GAvvKC-_Lu6sGKzkBe6rUs',
    ],
    colors: [{ name: 'Obsidian Black', hex: '#000000' }],
    sizes: ['One Size'],
  },
];

export const ALL_PRODUCTS: Product[] = [...PRODUCTS, ...ACCESSORY_LOOK_ITEMS];

export const DEFAULT_BAG_ITEMS: BagItem[] = [
  {
    id: 'bag-1',
    productId: 'architectural-wool-blazer',
    title: 'Structured Double-Breasted Wool Blazer',
    category: 'Tailoring',
    price: 680,
    color: 'Obsidian Black',
    size: 'S (FR 36)',
    qty: 1,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBlp5EMfauy2-g7EN3JnPiv40FgmZlIl8iVrBOYxq5A4H-A7oNgI4Zu1HlvqpoT1UY63Reeww9KJkBNlE2gzDcGY5H-LH9y-noI6XF1u0mgbMo7V7Te-r0DsmszBjWxFXk27YhYl-JV5NsRUMYwQ6Q4y_lRRkzgg8HaZ9_dUINwrlh4yVhZ1kHosGsdgKUN9qVr6YColP0dl8HK3O8dt2e8Q5L16FkU-TrTMDuOaOA',
  },
  {
    id: 'bag-2',
    productId: 'bias-cut-silk-midi-dress',
    title: 'Bias-Cut Silk Satin Maxi Dress',
    category: 'Dresses',
    price: 490,
    color: 'Noir',
    size: 'M (FR 38)',
    qty: 1,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA-5yzVKCSKrdnHRHKOBSkfsM45uQgA8ECZqZJ_DCSYsz9YQJyMkOu1yRmQiNe1Zb_aycmVztrMFkPChnkfZf0hzB5N5ffmZWYQVE5md85nC-8U4yo62zesE6EP45csXSEaFBQ0mYlRuOdPPhJeJeED2kdLfD562KQF9wYn1-o--aoQvBN3ajG2NtQScXkS5cslFJ9c5n6oS8DI-Jku20YtsNtHEmVmOC1_2RGmyxs',
  },
  {
    id: 'bag-3',
    productId: 'fine-merino-cardigan',
    title: 'Fine-Gauge Merino Turtleneck',
    category: 'Knitwear',
    price: 320,
    color: 'Chalk White',
    size: 'S (FR 36)',
    qty: 1,
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAjkH355w1rhl_qFPpEiIU-0lNic0ReOfEAyf9xni0j0BMdKRKvjXpducXUzHN_6qfk3yIgIA01NdRdhlnuXDDF6xZ1W8-uSu8UI4IioTz8kRgMRdjS3BedO2N0qnonxQVuGFhOt-wq9_cwL_eT1g66ZSpFmeDzUSsoHQ6lzU7czUv_WfD9h3trGbMN47Z5P4dCXTXzlsL3-7hqmckgWF3kvUETxzuDs2lqe8Zw3B8',
  },
];

export const DEFAULT_WISHLIST_ITEMS: WishlistItem[] = [
  {
    id: 'wish-1',
    productId: 'architectural-wool-blazer',
    title: 'Wool-Silk Tailored Blazer',
    category: 'Tailoring',
    price: 1250,
    selectedSize: 'S',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxYrHKc8u8vyas6GTrkj0VXaKH69tyY_14OcYxRCoaFUigvtJ8860wOny8LtDU-eb8Z_YjBw5aLoH_QexeHsxp83sjiO4W6wVxa2fM8btAAzspT4W1VInnahGG7d7GlVEVLuFS5kdY-RclpxFRvRDnHH5oMQlEtWjdrgNZAfeF4mVRGMRJ_l2BbkVv5Jc9j4tUWNsAxHiamKQlUMEkb6sQDiuRPW_pzluzsJMES2E',
  },
  {
    id: 'wish-2',
    productId: 'bias-cut-silk-midi-dress',
    title: 'Draped Silk Midi Dress',
    category: 'Dresses',
    price: 980,
    selectedSize: 'XS',
    unavailableSizes: ['L'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAdWklfYXZ9-x6S0eQBKwpbBJpDL9sBByOS1Ss2OfXAt0NN_yjIwQDonvOoWi1J7PGPTbh5vfIjNh9fn_3nDX0GUWoRTQWfUcSSW1TckGrSSshYg_dzGcsqCq64gWC-ucq5yDyxwxWoir6Bq9LpKY2m0xgK0hgAk3Bd3Mr91vVdzy5C_raEn1YHqbcN8yKxqHoDvHIbJnNDHErvUu8i-5wqRax9RE3GKI5tfCalcOk',
  },
  {
    id: 'wish-3',
    productId: 'ribbed-cashmere-turtleneck',
    title: 'Cashmere Turtleneck Knit',
    category: 'Knitwear',
    price: 690,
    selectedSize: 'M',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBtpPGGkOGVijo84o8LlAToxRUwl6GT-P_aHG-TSB0p5_4_XV9qRwXbf587ifwavzfAdVDxMSf8Cp5Iy9K2S-yjkzjM1SFyHVR4oCDeqTLAALFqffPSPgahVjwTafSZFfTBhqjalb7tq4VYpvPxdOgQKEdXrNVHW_uJ8e3ePr3ihc_HTps4c7WLjU5BH33s5I6NZyT0GDeFENJ1iCxQhOy2kzkLjqQiz4gpOtej1jo',
  },
  {
    id: 'wish-4',
    productId: 'structured-wool-trench',
    title: 'Double-Breasted Trench Coat',
    category: 'Outerwear',
    price: 1650,
    selectedSize: 'S',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDdHKyayv91faQBN5uhIrHZkel-yD2RtKLDCDSQvSZkIvGmOIeXGM3XBNoo2LjrxrRjBjhC5jF8V-rfRLBKs2fN_wlgSbbeROJzDX2tVm9-JkFI-9B62NmBj57M63EV-JDlUjIb0uyXICZMQ9EYqedrYK1GFYqigQEtpo7fj5tV0nKQQRZKOIloretKbpKnbbrXB8djYeUmlnlMWQRVBtjHlVFH7yv5K6dtWg5nVRU',
  },
  {
    id: 'wish-5',
    productId: 'tailored-wide-leg-trouser',
    title: 'Pleated Wide-Leg Trousers',
    category: 'Tailoring',
    price: 580,
    selectedSize: 'M',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAXEYsOLOG1SrJn08bCwUnjAloz9cfsxDYbjKun0BtJi_PtqdFX4qn2IWbVXmFFKa2Nz84GwQK_aocIssEmWPjT4NHF4UPRHNMUwaa4uulfReFR1mJhwybQGLQmjk1H4lNP7EUeHPNw-Zik5zvdaHXrkca2Y-xo1w00lhNd22I2xibTMNq6HdMf6Jp6BajsY3dWP1zk9oc8vLsgRpPp2pvdDOaqhoKmCrpNIVA7hN0',
  },
  {
    id: 'wish-6',
    productId: 'fine-merino-cardigan',
    title: 'Asymmetric Poplin Shirt',
    category: 'Tailoring',
    price: 420,
    selectedSize: 'S',
    unavailableSizes: ['XS'],
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBeRJCYVBe5RFSJDMvF0HsgWMyTSNZhIHeI1xwW_mUdPYiS-9oE1NPws-geh68RF7Zzc4GEc4u8OXGUaBvWtlhbP7WGhKdfcMLIXtNYV25MaHwXF0VbQliMVE_Ly8FauJyHcinrDrL-92JzefHtRZ6_Ll-CSud9s4UkuhtezXT5s1dX6Hb2ZmfjMu6HV340jshKicFYYE_JxXrhHxDEZiq85ZNv6QXpR21w9t6td-I',
  },
];

export const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr-paris',
    label: 'Paris Residence',
    firstName: 'Camille',
    lastName: 'Laurent',
    address: '24 Rue du Faubourg Saint-Honoré',
    apartment: 'Suite 4B',
    city: 'Paris',
    country: 'France',
    postal: '75008',
    phone: '+33 6 12 45 78 90',
    isDefault: true,
  },
];

export const DEFAULT_PAYMENT_METHODS: SavedPaymentMethod[] = [
  {
    id: 'pm-visa-4242',
    brand: 'VISA',
    last4: '4242',
    expiry: '09/28',
    cardholder: 'CAMILLE LAURENT',
    isDefault: true,
  },
];

export const DEFAULT_ORDERS: OrderRecord[] = [
  {
    id: 'order-8492',
    orderNumber: '#AN-8492',
    dateLabel: 'Feb 14, 2025',
    itemsSummary: 'Structured Wool Trench Coat, Silk Bias Slip Dress',
    itemCount: 2,
    subtotal: 1840,
    shippingCost: 0,
    discountAmount: 0,
    taxAmount: 0,
    total: 1840,
    status: 'Delivered',
    shippingName: 'Camille Laurent',
    shippingAddress: '24 Rue du Faubourg Saint-Honoré, Suite 4B, Paris 75008, France',
    deliveryMethod: 'Complimentary Atelier Standard',
    paymentSummary: 'VISA •••• 4242',
  },
  {
    id: 'order-8310',
    orderNumber: '#AN-8310',
    dateLabel: 'Jan 28, 2025',
    itemsSummary: 'Cashmere Mock-Neck Sweater',
    itemCount: 1,
    subtotal: 620,
    shippingCost: 0,
    discountAmount: 0,
    taxAmount: 0,
    total: 620,
    status: 'In Transit',
    shippingName: 'Camille Laurent',
    shippingAddress: '24 Rue du Faubourg Saint-Honoré, Suite 4B, Paris 75008, France',
    deliveryMethod: 'Express Air Courier',
    paymentSummary: 'VISA •••• 4242',
  },
  {
    id: 'order-7904',
    orderNumber: '#AN-7904',
    dateLabel: 'Dec 09, 2024',
    itemsSummary: 'Double-Breasted Tailored Blazer, Pleated Wide Trousers',
    itemCount: 2,
    subtotal: 1490,
    shippingCost: 0,
    discountAmount: 0,
    taxAmount: 0,
    total: 1490,
    status: 'Delivered',
    shippingName: 'Camille Laurent',
    shippingAddress: '24 Rue du Faubourg Saint-Honoré, Suite 4B, Paris 75008, France',
    deliveryMethod: 'Complimentary Atelier Standard',
    paymentSummary: 'VISA •••• 4242',
  },
  {
    id: 'order-7412',
    orderNumber: '#AN-7412',
    dateLabel: 'Oct 19, 2024',
    itemsSummary: 'Asymmetric Satin Midi Skirt',
    itemCount: 1,
    subtotal: 540,
    shippingCost: 0,
    discountAmount: 0,
    taxAmount: 0,
    total: 540,
    status: 'Returned',
    shippingName: 'Camille Laurent',
    shippingAddress: '24 Rue du Faubourg Saint-Honoré, Suite 4B, Paris 75008, France',
    deliveryMethod: 'Complimentary Atelier Standard',
    paymentSummary: 'VISA •••• 4242',
  },
];
