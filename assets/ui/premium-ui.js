/* Asset-safe UI enhancer: old UI stays in place unless each individual asset loads. */
(function(){
 'use strict';
 var root=document.documentElement;
 var base='https://cdn.jsdelivr.net/gh/cazikman/fantik-kazino@main/assets/ui/';
 var assets={};
 function add(key,path){assets[key]=base+path+'?v=20261129'}
 ['common','rare','epic','legendary'].forEach(function(x){add('rarity-'+x,'rarity/rarity-'+x+'.webp')});
 ['active','locked','vip','new','luck-x2','completed','unavailable'].forEach(function(x){add('status-'+x,'statuses/status-'+x+'.webp')});
 ['cases','shop','profile','inventory','achievements','collections','settings'].forEach(function(x){add('icon-'+x,'icons/icon-'+x+'.svg')});
 ['primary-gold','secondary-purple','action-cyan','danger-red','icon-round'].forEach(function(x){add('button-'+x,'buttons/button-'+x+'.svg')});
 ['card-frame','panel-outline','gold-divider','corner'].forEach(function(x){add('decoration-'+x,'decorations/decoration-'+x+'.svg')});
 ['blue-cosmos','gold-rays','purple-lightwaves','purple-mist','violet-beams'].forEach(function(x){add('decoration-texture-'+x,'decorations/texture-'+x+'.webp')});
 ['coins','gem','gift','trophy','crown','clover','chest','potion','ticket','vip-badge','star','lightning','horseshoe','casino-chip','medal'].forEach(function(x){add('reward-'+x,'rewards/reward-'+x+'.webp')});
 var loaded={};
 function preload(key,url){return new Promise(function(resolve){var im=new Image(),settled=false;function done(ok){if(settled)return;settled=true;if(ok){loaded[key]=true;root.classList.add('ui-a-'+key)}resolve(ok)}im.onload=function(){done(true)};im.onerror=function(){done(false)};im.src=url;if(im.complete&&im.naturalWidth>0)done(true)})}
 function classifyRarity(el){var t=(el.textContent||'').trim().toLowerCase();var k=/легендар/.test(t)?'legendary':/эпичес/.test(t)?'epic':/редк/.test(t)?'rare':/обычн/.test(t)?'common':'';if(k&&loaded['rarity-'+k])el.classList.add('ui-rarity','ui-rarity-'+k)}
 function applyButtons(){
  var groups={gold:'#rgo,#dgo,#copen,#ugo,#profilePromoSubmit,#profileAuthorSubmit,#adminCandySubmit,#adminCaseSubmit,#adminPayoutSubmit',purple:'#dclr,#cback,#invFav,#invLock,#mute',cyan:'#cquick,#eventClaim',danger:'#csell,#cbatchSell,#isell,#iall',round:'#dailyPromoCopy'};
  Object.keys(groups).forEach(function(k){var cls='ui-btn-'+k,asset={gold:'button-primary-gold',purple:'button-secondary-purple',cyan:'button-action-cyan',danger:'button-danger-red',round:'button-icon-round'}[k];if(!loaded[asset])return;document.querySelectorAll(groups[k]).forEach(function(el){el.classList.add(cls)})});
 }
 function applyNav(){var map={cases:'cases',shop:'shop',profile:'profile',inv:'inventory',achievements:'achievements',collections:'collections',settings:'settings'};document.querySelectorAll('nav .tab[data-t]').forEach(function(el){var key=map[el.dataset.t],asset='icon-'+key;if(!key||!loaded[asset]||el.querySelector('.ui-nav-icon'))return;var raw=el.textContent.trim();var label=raw.replace(/^\p{Extended_Pictographic}[\uFE0E\uFE0F]?\s*/u,'');if(!label)label=raw;el.textContent='';var icon=document.createElement('span');icon.className='ui-nav-icon';icon.setAttribute('aria-hidden','true');el.appendChild(icon);el.appendChild(document.createTextNode(label))})}
 function applyStatus(el){var t=(el.textContent||'').toLowerCase(),k='';if(/недоступ/.test(t))k='unavailable';else if(/скоро|закрыт|заблок/.test(t))k='locked';else if(/заверш|выполн/.test(t))k='completed';else if(/нов/.test(t))k='new';else if(/vip|вип/.test(t))k='vip';else if(/x2|×2|двойн/.test(t))k='luck-x2';else if(/актив/.test(t))k='active';else if(/недоступ/.test(t))k='unavailable';if(k&&loaded['status-'+k])el.classList.add('ui-status-icon','ui-status-'+k)}
 function applyDecorations(){
  if(loaded['decoration-card-frame'])document.querySelectorAll('#cgrid .cs,.shop-item').forEach(function(x){x.classList.add('ui-card-frame')});
  if(loaded['decoration-panel-outline'])document.querySelectorAll('.ctl,.profile-card,.shop-preview,.admin-card').forEach(function(x){x.classList.add('ui-panel-frame')});
  if(loaded['decoration-gold-divider'])document.querySelectorAll('.cases-heading').forEach(function(x){x.classList.add('ui-divider')});
  if(loaded['decoration-texture-blue-cosmos'])document.querySelectorAll('.shop-preview').forEach(function(x){x.classList.add('ui-texture-blue')});
  if(loaded['decoration-texture-purple-lightwaves'])document.querySelectorAll('.profile-card').forEach(function(x){x.classList.add('ui-texture-purple')});
  if(loaded['decoration-texture-purple-mist'])document.querySelectorAll('.profile-settings').forEach(function(x){x.classList.add('ui-texture-mist')});
  if(loaded['decoration-texture-violet-beams'])document.querySelectorAll('.collection-info').forEach(function(x){x.classList.add('ui-texture-beams')});
  if(loaded['decoration-texture-gold-rays'])document.querySelectorAll('.admin-card').forEach(function(x){x.classList.add('ui-texture-gold')});
 }
 function applyRewards(){var box=document.querySelector('#cchoice'),prize=document.querySelector('#cprize');if(!box||!prize)return;var t=(prize.textContent||'').toLowerCase();var rules=[['casino-chip',/фишк|casino chip/],['vip-badge',/vip|вип/],['coins',/монет|фантик|валют/],['gem',/самоцвет|кристалл|драгоцен|гем/],['gift',/подар/],['trophy',/кубок|трофей/],['crown',/корон/],['clover',/клевер/],['chest',/сундук/],['potion',/зель|эликсир/],['ticket',/билет|лотер/],['star',/звезд/],['lightning',/молни/],['horseshoe',/подков/],['medal',/медал/]];var hit=rules.find(function(r){return r[1].test(t)&&loaded['reward-'+r[0]]});box.classList.remove.apply(box.classList,Array.from(box.classList).filter(function(c){return c.indexOf('ui-reward-')===0}));if(hit)box.classList.add('ui-reward-art','ui-reward-'+hit[0]);else box.classList.remove('ui-reward-art')}
 function applyProfileIcons(){var specs=[['#achievementList','achievements'],['#collectionInfo','collections'],['.profile-settings h3','settings']];specs.forEach(function(pair){var target=document.querySelector(pair[0]),key=pair[1];if(target&&target.tagName!=='H3'&&target.parentElement)target=target.parentElement.querySelector('h3');if(!target||!loaded['icon-'+key]||target.querySelector('.ui-heading-icon'))return;var icon=document.createElement('span');icon.className='ui-heading-icon ui-heading-'+key;icon.setAttribute('aria-hidden','true');target.insertBefore(icon,target.firstChild)})}
 function refresh(){document.querySelectorAll('.rarity,.reward-rarity').forEach(classifyRarity);document.querySelectorAll('.case-lock-note,.collection-event-state').forEach(applyStatus);applyButtons();applyNav();applyProfileIcons();applyDecorations();applyRewards()}
 Promise.all(Object.keys(assets).map(function(k){return preload(k,assets[k])})).then(function(){refresh();var target=document.body||document.documentElement;var mo=new MutationObserver(function(){refresh()});mo.observe(target,{subtree:true,childList:true,characterData:true});});
})();
