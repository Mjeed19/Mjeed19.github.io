// Contact details worked out from content/settings.json (phone formats, WhatsApp link, counter key, handles).
export const profile = (set) => {
  const phone = (set.phone ?? '').replace(/\D/g, '');
  const handle = (u) => (u || '').replace(/\/+$/, '').split('/').pop();
  const [counterNs, counterKey] = (set.counter ?? '').split('/');
  return {
    phone,
    tel: phone && `tel:${phone.replace(/^0/, '+966')}`,
    wa: phone && `https://wa.me/${phone.replace(/^0/, '966')}`,
    phoneText: phone.replace(/^(0\d\d)(\d{3})(\d{4})$/, '$1 $2 $3'),
    counterNs, counterKey,
    // "abdulmajeed-aljuhani-a94702240" → "Abdulmajeed Aljuhani"
    linkedinName: handle(set.linkedin).replace(/-[a-z0-9]*\d[a-z0-9]*$/i, '').split('-').map((w) => w[0]?.toUpperCase() + w.slice(1)).join(' '),
    githubName: handle(set.github),
  };
};
