var MusicIsALive = true;
var MusicChange = false;

var Albums = ['Mindfulness', 'OpenEyes', 'Wisdom', 'Confrontation'];
var Albums_Nr = [['Addiction','CityLife','HelpSyndrom','Homeless','Hope','ModernSlavery','Nature','Political_Insanaty'],
                 ['Hysterical','LastChallenge','Life','MagicLove','Religion','Rolling_a_bike','Sensation_Hate','TheMob'],
                 ['Brother','Imigration','Leader','LoveBoundness','MiddLifeCrises','OlderAge','Parasites','Purity'],
                 ['Glorified_new_Time','Leis','On_my_knees','Outsourced','Lust','Reachable','Romantic']];
var videos = 'Life, Political_Insanaty, Leader, CityLife, Hope, Religion';

var swichTd;
var logoTd;
var td_Alb = [];
var txNode = [];
var txtNode = [];
var titlecell = [];
var txcell = [];
var table_2;
var table_2_1 = [];
var table_03;

var txdiv;

var soundPlayer;

var selected;

function musictextvideo() {
    var swichStat = 'closed';
    if(MusicIsALive)
          swichStat = 'open';
    
    if(MusicChange) {
       swichTd.removeChild(swichTd.lastChild);
       logoTd.removeChild(logoTd.lastChild);
       while (table_2.hasChildNodes()) {
                   table_2.removeChild(table_2.lastChild);
            } 
        table_2_1 = [];
        while (videodiv.hasChildNodes()) {
                   videodiv.removeChild(videodiv.lastChild);
            } 
            
        if(txdiv !== undefined)     
        while (txdiv.hasChildNodes()) {
                   txdiv.removeChild(txdiv.lastChild);
            }
            
        if(typeof soundPlayer !== 'undefined' && !soundPlayer.paused) 
           createAudio('stop',soundPlayer,'');  
    }
    
    document.body.style.background = "transparent";
    
        swichTd = document.getElementById('swicher');
        swichTd.appendChild(createImg('swicherImg','./Pictures/swicher_'+swichStat+'.png','swicher','30px','70px'));
        logoTd = document.getElementById('logoAuthor');
        logoTd.appendChild(createImg('logoImg','./Pictures/logoAuthor.png','logoAuthor','120px','100px'));
       
        table_2 = document.getElementById('table_2'); 
        div_2 = document.createElement('div');
    var tr_Albums = [];
    var td_Albums = [];
    var tr_Alb = [];

    
    var n = 0;
    for(var i=0;i<Albums.length;i++) {
    
        table_2_1[i] = document.createElement('table');
        var tr1_Album = document.createElement('tr');
        var tr2_Album = document.createElement('tr');
        var td_Album = document.createElement('td');
        var td_Opener = document.createElement('td');
        
        td_Album.appendChild(createImg('AlbumImg','./Albums/'+Albums[i]+'/'+Albums[i]+'.png',Albums[i],'120px','220px'));
        td_Opener.appendChild(createImg('AlbImg_'+i,'./Pictures/Album_closed.png',Albums[i],'30px','220px'));
        
        tr1_Album.appendChild(td_Album);
        tr2_Album.appendChild(td_Opener);
        
        table_2_1[i].appendChild(tr1_Album);
        table_2_1[i].appendChild(tr2_Album);
        
    }
    
    for(var i=0;i<table_2_1.length;i++) {        
        
        if(!(""+(i/2)).includes('.')) {
           var trLine = document.createElement('tr');
           var tdLine = document.createElement('td');
               tdLine.appendChild(table_2_1[i]);
           trLine.appendChild(tdLine);
           if(i == table_2_1.length -1)
               table_2.appendChild(trLine);
        } else {
           trLine.appendChild(table_2_1[i]);
           var tdLine1 = document.createElement('td');
               tdLine1.appendChild(table_2_1[i]);
           trLine.appendChild(tdLine1);
           table_2.appendChild(trLine);
        }
        
    }
    
}  

function createPresentation(tabNr, Album_Name) {

        var table_03 = document.createElement('table');
        var tr_03 = [];
        var td_03 = [];
        for(var i=0;i<Album_Name.length;i++) {
            
            td_03 = [];
            
            tr_03[i] = document.createElement('tr');
            td_03[td_03.length] = document.createElement('td');
            
            td_03[td_03.length -1].appendChild(createTitle(txNode.length, Albums[tabNr]+'_'+Album_Name[i], 'Title', 'black'));
        
            td_03[td_03.length] = document.createElement('td');
            td_03[td_03.length -1].appendChild(createTx(txtNode.length, Albums[tabNr]+'_'+Album_Name[i], 'Text', 'blue'));
            td_03[td_03.length] = document.createElement('td');
            var color = 'red';
            if(videos.includes(Album_Name[i]))
                color = 'blue';
            td_03[td_03.length -1].appendChild(createTx(txtNode.length, Albums[tabNr]+'_'+Album_Name[i], 'Video', color));
            
            for(var n=0;n<3;n++)
                tr_03[i].appendChild(td_03[n]);
            
            table_03.appendChild(tr_03[i]);
                
        }
        
        table_2_1[tabNr].appendChild(table_03);    
        return table_2_1[tabNr];
}

function createTitle(n,name,title,color) {
    titlecell[n] = document.createElement('td');
    titlecell[n].name = name+'_'+title;
    titlecell[n].style.color = color;
    titlecell[n].style.fontSize = '14px';
    if(MusicIsALive)
        titlecell[n].onclick = function(event) {
           var color = 'green';
           if(event.target.style.color === 'green')
              color = 'black';
           
           var Album = event.target.name.substring(0,event.target.name.indexOf('_'));
           var Song =  event.target.name.substring(event.target.name.indexOf('_') +1, event.target.name.lastIndexOf('_'));
           for(var i=0;i<titlecell.length;i++) 
               if(titlecell[i].style.color === 'green')
                  titlecell[i].style.color = 'black';
        
                  
           event.target.style.color = color;  
           
           if(color === 'green') {
              if(typeof soundPlayer !== 'undefined' && !soundPlayer.paused) {
                 createAudio('stop',soundPlayer,'');
                 soundPlayer = null;
              }
              
              while (videodiv.hasChildNodes()) {
                   videodiv.removeChild(videodiv.lastChild);
              }
              
              for(var i=0;i<txcell.length;i++)
               if(txcell[i].style.color === 'green')
                  txcell[i].style.color = 'blue';
              
              soundPlayer = new Audio('./Albums/'+Album+'/'+Song+'.flac');
              createAudio('play',soundPlayer,'./Albums/'+Album+'/'+Song+'.flac');
           } else if(color === 'black')
              createAudio('stop',soundPlayer,'');
           
    }
    
    txNode[n] = document.createTextNode(name.substring(name.indexOf('_')+1));
	txNode[n].type = "titleNode_"+n;
	txNode[n].name = name;

    titlecell[n].appendChild(txNode[n]);

    return titlecell[n];
}

function createTx(n,name,tx,color) {
        txcell[n] = document.createElement('td');
        txcell[n].name = name+'_'+tx;
        txcell[n].style.color = color;
        txcell[n].style.fontSize = '12px';
        if(color !== 'red')
        txcell[n].onclick = function(event) {
           var Album = event.target.name.substring(0,event.target.name.indexOf('_'));
           var Song =  event.target.name.substring(event.target.name.indexOf('_') +1);
           for(var i=0;i<txcell.length;i++)
               if(txcell[i].style.color === 'green')
                  txcell[i].style.color = 'blue';
           event.target.style.color = 'green';    
           
           if(event.target.name.endsWith('Video')) {
              createVideoDisplay('./Albums/'+Album+'/'+Song+'.webm');
           } else {
              createTxDisplay('./Albums/'+Album+'/'+Song+'.jpg');
           }
        }
        
    txtNode[n] = document.createTextNode(tx);
	txtNode[n].type = "txtNode_"+n;
	txtNode[n].name = name;

    txcell[n].appendChild(txtNode[n]);

    return txcell[n];
}

function createImg(id,path,theme,height,width) {

    if(id == "swicherImg") {
       var swichImg = document.createElement("img");
       swichImg.setAttribute('id', id);
       swichImg.setAttribute('src', path);
       swichImg.setAttribute('name', theme);
       swichImg.setAttribute('height', height);
       swichImg.setAttribute('width', width);
       swichImg.onclick = function(event) {
           MusicChange = 'true';
           if(event.target.src.includes('closed')) {
              event.target.src = event.target.src.replace('closed','open'); 
              MusicIsALive = true;
              //Albums = ['Mindfulness', 'OpenEyes', 'Wisdom', 'Confrontation'];
              musictextvideo();
           } else {
              event.target.src = event.target.src.replace('open','closed');
              MusicIsALive = false;
              //Albums = ['Mindfulness', 'OpenEyes'];
              musictextvideo();
           }
       }
       
       return swichImg;
    } else if(id == "logoImg") {
       var logoImg = document.createElement("img");
       logoImg.setAttribute('id', id);
       logoImg.setAttribute('src', path);
       logoImg.setAttribute('name', theme);
       logoImg.setAttribute('height', height);
       logoImg.setAttribute('width', width);
       
       return logoImg;
    } else if(id == "AlbumImg") {
       var AlbumImg = document.createElement("img");
       AlbumImg.setAttribute('id', id);
       AlbumImg.setAttribute('src', path);
       AlbumImg.setAttribute('name', theme);
       AlbumImg.setAttribute('height', height);
       AlbumImg.setAttribute('width', width);
       
       return AlbumImg;
    } else if(id.startsWith("AlbImg")) {
       var AlbImg = document.createElement("img");
       AlbImg.setAttribute('id', id);
       AlbImg.setAttribute('src', path);
       AlbImg.setAttribute('name', theme);
       AlbImg.setAttribute('height', height);
       AlbImg.setAttribute('width', width);
       AlbImg.onclick = function(event) {
           var nr = parseInt(event.target.id.substring(event.target.id.lastIndexOf('_')+1));
           if(event.target.src.includes('closed')) {
              event.target.src = event.target.src.replace('closed','open');
              createPresentation(nr,Albums_Nr[nr]);
           } else {
              if(typeof soundPlayer !== 'undefined' && !soundPlayer.paused) 
                 createAudio('stop',soundPlayer,'');
              if (typeof txdiv !== 'undefined')  
              while (txdiv.hasChildNodes()) {
                   txdiv.removeChild(txdiv.lastChild);
              }
              while (videodiv.hasChildNodes()) {
                   videodiv.removeChild(videodiv.lastChild);
              }
              table_2_1[nr].removeChild(table_2_1[nr].lastChild);
              event.target.src = event.target.src.replace('open','closed');
           }
       }
       
       return AlbImg;       
     } else if(id.startsWith("SongImg")) {
       var SongImg = document.createElement("img");
       SongImg.setAttribute('id', id);
       SongImg.setAttribute('src', path);
       SongImg.setAttribute('name', theme);
       SongImg.setAttribute('height', height);
       SongImg.setAttribute('width', width);
       return SongImg;
    }
}      

function createTxDisplay(selected) {

     txdiv = document.getElementById('txdiv');
     txdiv.style.overflow = 'auto';
     txdiv.style.width = '420px';
     txdiv.style.height = '160px';
        
     while (txdiv.hasChildNodes()) {
                   txdiv.removeChild(txdiv.lastChild);
            }
            
      txdiv.appendChild(createImg('SongImg',selected,'SongImg','840px','420px'));      
       
      scrollTo(0, (document. body. scrollHeight) +480); 
}

function createAudio(status,player,selected) {
    
     if(status === 'play')
        player.play();
     else if(status === 'stop') {
        player.pause();
        player.currentTime = 0;
     }
    
}

function createVideoDisplay(selected) {
    
    var videodiv = document.getElementById('videodiv');
    var scto = 480;
    
    if(typeof soundPlayer !== 'undefined' && !soundPlayer.paused) {
       createAudio('stop',soundPlayer,'');
       for(var i=0;i<titlecell.length;i++) 
               if(titlecell[i].style.color === 'green')
                  titlecell[i].style.color = 'black';
       }
        
    while (videodiv.hasChildNodes()) {
                   videodiv.removeChild(videodiv.lastChild);
            }
         
         
         var videoDisplay = document.createElement('video')
             videoDisplay.src = selected;
             videoDisplay.autoplay = true;
             videoDisplay.setAttribute("controls","controls");
             
             videoDisplay.style.width = '420px';
             videoDisplay.style.height = '420px';
             videoDisplay.style.background = '7f7f7f';
             
             if(selected.endsWith('.mp3')) {
                videoDisplay.style.width = '420px';
                videoDisplay.style.height = '30px';
                scto = 30;
             }
             
            
             videodiv.appendChild(videoDisplay);
             

	 scrollTo(0, (document. body. scrollHeight) +scto);

}
    
