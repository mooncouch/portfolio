(() => {
  const page = location.pathname.split('/').pop();
  if (page === 'projects.html') {
    location.replace('work.html' + (location.hash || '#selected-work'));
  } else if (page === 'about.html' && /^#work-experience(?:-title)?$/.test(location.hash)) {
    location.replace('experience.html#work-experience');
  }
})();
