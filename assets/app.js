// small shared utilities (used by pages)
(function(){
  window.app = {
    goHome: function(){ location.href='home.html'; },
    parseProfile: function(){ try { return JSON.parse(sessionStorage.getItem('profile')||'{}'); } catch(e){return {};}}
  };
})();
