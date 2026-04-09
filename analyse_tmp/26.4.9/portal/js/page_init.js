//IP地址转换成整型
function ip2int(ip) {
			var num = 0;
			ip = ip.split(".");
			num = Number(ip[0]) * 256 * 256 * 256 + Number(ip[1]) * 256 * 256 + Number(ip[2]) * 256 + Number(ip[3]);
			num = num >>> 0;
			return num;
}
//整型解析为IP地址
function _int2iP(num)
{
    var str;
    var tt = new Array();
    tt[0] = (num >>> 24) >>> 0;
    tt[1] = (((num << 8) >>> 24) >>> 0);
    tt[2] = (num << 16) >>> 24;
    tt[3] = (num << 24) >>> 24;
    str = String(tt[0]) + "." + String(tt[1]) + "." + String(tt[2]) + "." + String(tt[3]);
    return str;
}



/* 等待插件，true表示开始，false表示结束 */
function run_waitMe(obj, desc) {
	if (obj) {
		var effect = 'timer';
		$('body').waitMe({
			effect : effect,
			text : desc,
			bg : 'rgba(255,255,255,0.7)',
			color : '#000',
			sizeW : '60px',
			sizeH : '60px',
			source : ''
		});
	} else {
		$("body").waitMe("hide");
	}
}
function showNoticeInfo(obj){
	var  noticeInfo = $(obj).parent().find(".noticeInfo").html();
	var  title =$(obj).attr("title");
	 layer.open({
			type:1,
			title: title,
			btn:['关闭'],
			closeBtn: 0,
			shade: 0.6,
			shadeClose: false, //chick shadeClose否点击遮罩关闭
			area: ['80%','80%'],
			content: noticeInfo
			,yes: function(index, layero){
				layer.closeAll();
		     }
		});
	//noticeInfo.layerModel({title:'系统消息',center:true,bgColor:'rgba(0,0,0,.5)'});
}


function sbmitQustion(){

	 var answer = '', checkFlag = true, userId = $("#userId").val();
	 $("input[id^='exam_']").each(function(){// 题目
		var quest = $(this).val();
		answer += quest+'_';
		var selnum = $("input[name='op_exam_"+quest+"']:checked").size();
		if(selnum>0){
			 $("input[name='op_exam_"+quest+"']:checked").each(function(){// 选项
				answer += $(this).val()+ ';';
			});
			answer +='#';
		}else{// 没有选择的题目
			$.tooltip('还有未完成的题目噢!', tripFailTime, false);
			$("#exam_"+quest).focus();
			checkFlag = false;
		}
	 });

	if(checkFlag&&answer != ''){ //submit
		$.ajax({
			url : '/page/submitAnswer.do',
			data : {
				answer : answer,
				userId : userId
				},
			type : 'POST',
			dataType : 'json',
			success :function(rst){
				if(rst=='1'){
					$('#questShow').close();
					$.tooltip('问卷提交完成!', tripFailTime, false);
				}
			},error : function(rst){
				$.tooltip('问卷提交失败!', tripFailTime, false);
			//	alert('提交问卷失败');
			}
		});
	}
}

	// 问卷信息
function initQustoin(){
	var  hasQuest = true;
	if(questJSON==''){
		hasQuest =  false;
	}
	if(hasQuest){
				//解析问卷json
		var content = '<div id="questShow">'; // start
		var onceFlag = true;
		for(var i = 0, k = questJSON.length; i <  k; i++){
			var quest = questJSON[i];
			if(window.console){console.log(quest.examContent)}
			if(onceFlag){
				content+='<div class="questtitle">'+quest.title+'<input  type="hidden" id="questId" value="'+quest.questId+'"/></div>';
				content += '<div class="questContent">';//content start
				onceFlag = false;
			}

			content +='<div><span class="quests"><p>'+quest.examNumber+'.'+ quest.examContent +': </p>'+'<input type="hidden" value="'+quest.examId+'" id="exam_'+quest.examId+'" /><input type="hidden" name="questNum" value="'+quest.examNumber+'"/></span><br>';
			var optionType = ''; // 类型
			if(quest.examType =='0'){ // 单选
				optionType = 'type="radio"';
			}else{ //多选
				optionType = 'type="checkBox"';
			}
			var  options = quest.options;
			for(var m = 0,n = options.length; m<n;m++){ // 选项
				var tmpOption = options[m];
				content +='<label><input '+optionType+' name="op_exam_'+quest.examId+'" value="'+tmpOption.optionId+'" />'+tmpOption.optionContent+'</label><br>'
				//content +=tmpOption.optionContent+' : '+tmpOption.optionId+' | ';
			}
			content +='</div><br>';
		}
		content += '<div class="questfoot"><input type="button" id="questBtn" onclick="sbmitQustion()" value="提交问卷"/></div><br>'
		content += '</div>';//content end
		content +='</div>'; //end
		$(content).layerModel({title:'问卷',center:true,bgColor:'rgba(27, 5, 5, 0.87)'});

		//	$("#optiscrolldiv").optiscroll({ maxTrackSize: 20, preventParentScroll: true});
		//调用js加载样式

	}

}


// 浮动广告处理
var x_float_notice = 50, y_float_notice = 60;
var xin = true, yin = true;
var step = 1;
var delay = 50;
var obj = document.getElementById("floatNotice");
function floatAD() {
	var L = T = 0;
	var R = $(window).width() - obj.offsetWidth;
	var B = $(window).height() - obj.offsetHeight;
	$("#floatNotice").css("top", (y_float_notice + document.body.scrollTop) + "px");
	$("#floatNotice").css("left", (x_float_notice + document.body.scrollLeft) + "px");
	x_float_notice = x_float_notice + step * (xin ? 1 : -1);
	if (x_float_notice < L) {
		xin = true;
		x_float_notice = L;
	}
	if (x_float_notice > R) {
		xin = false;
		x_float_notice = R;
	}
	y_float_notice = y_float_notice + step * (yin ? 1 : -1);
	if (y_float_notice < T) {
		yin = true;
		y_float_notice = T;
	}
	if (y_float_notice > B) {
		yin = false;
		y_float_notice = B;
	}
}

$(function() {
	function showTip(num,tip_obj){
		$(tip_obj).html('正在为您打开页面,请稍等'+num+'秒！点击可关闭 ');
	}
	var numTime = 0;	var  tip = $("#openWxFixed");var isWx = is_Wx();
	window.timingAllScreen = function(countTime, screenType) {

			tip.show();
		if ($("#authOpenWxClient").length > 0 && $("#authOpenWxClient").val() == 'true') {
			numTime = 5;
		} else {
			numTime = countTime;
		}
		if(window.console){
			console.log("全屏视频广告秒数：" + countTime);
		}

		if (parseInt(screenType) == 0) {

			var interval = setInterval(function() {

				--numTime;
				showTip(numTime, tip); // 显示倒计时
				if (numTime == 0) {
					clearTimeout(interval);
					$("#first_allscreen").remove();
					tip.hide(); //隐藏提示
					if(window.console){
						console.log("清除认证前全屏广告（视频）");
					}

				}
			}, 1000);
		}
		if (parseInt(screenType) == 1) {
			var interval = setInterval(function() {
				--numTime;
					showTip(numTime, tip);
				if (numTime == 0) {
						clearTimeout(interval);
						$("#end_allscreen").remove();
						tip.hide(); //隐藏提示
					if(window.console){
						console.log("清除认证后全屏广告（视频）");
					}

				}
			}, 1000);
		}
		if (parseInt(screenType) == 2) {
			var interval = setInterval(function() {
				--numTime;
				showTip(numTime, tip);
				if ($("#authOpenWxClient").length > 0 && $("#authOpenWxClient").val() == 'true') {
					if(window.console){
						console.log('设置了自动唤起微信功能');
					}
					$("body").show();
					if (numTime == 3) {
						if(window.console){
							console.log("开始临时认证:" + numTime);
						}
						if(!isWx){// 微信浏览器不需操作
							authPortalWx();
						}

					} else if (numTime == 1) {
						if(window.console){
							console.log("开始唤起微信:" + numTime);
						}
						if(!isWx){// 微信浏览器不需操作
							openWxClient();
						}
					}

					if ($("#showTripInfo").length > 0) {
						if (numTime == 4) {
							$("#showTripInfo").text('认证中.');
						} else if (numTime == 3) {
							$("#showTripInfo").text('认证中..');
						} else if (numTime == 2) {
							$("#showTripInfo").text('认证中...');
						} else if (numTime == 1) {
							$("#showTripInfo").text('认证中....');
						}
					}
				}

				if (numTime == 0) {  //清除 清除认证前全屏广告（图片）
					$("#openWxFixed").hide();
					clearTimeout(interval);
					if ($("#authOpenWxClient").length > 0 && $("#authOpenWxClient").val() == 'true') {
						// $("#openWxFixed").text("校内WIFI认证须安装微信，如已安装请忽略提示！");
						$("#appTest").trigger('click');
						if(window.console){
							console.log('设置提示');
						}
					} else {
						$("#notice_pic_first").remove();
							tip.hide(); //隐藏提示
					}
					if(window.console){
						console.log("清除认证前全屏广告（图片）");
					}
				}
			}, 1000);
		}
		if (parseInt(screenType) == 3) {
			var interval = setInterval(function() {
				--numTime;
					showTip(numTime, tip);
				if (numTime == 0) {
					clearTimeout(interval);
					$("#notice_pic_end").remove();
						tip.hide(); //隐藏提示
					if(window.console){
						console.log("清除认证后全屏广告（图片）");
					}
				}
			}, 1000);
		}
		if (parseInt(screenType) == 4) {
			var interval = setInterval(function() {
				--numTime;
						showTip(numTime, tip);
				if (numTime == 0) {
					clearTimeout(interval);

					var urlPam = $("#urlParameter").val();
					$("#goLoginForm").attr("action", "/webauth.do?" + urlPam).submit();

					$("#notice_pic_center").remove();
						tip.hide(); //隐藏提示
					if(window.console){
						console.log("清除认证中全屏广告（图片）");
					}
				}
			}, 1000);
		}
		if (parseInt(screenType) == 5) {
			var interval = setInterval(function() {
				--numTime;
				showTip(numTime, tip);
				if (numTime == 0) {
					clearTimeout(interval);
					$("#center_allscreen").remove();
						tip.hide(); //隐藏提示
					if(window.console){
						console.log("清除认证中全屏广告（视频）");
					}
				}
			}, 1000);
		}
	}

	// 判断是否存在广告
	window.isHaslunbo1 = false;
	window.isHaslunbo2 = false;
	window.isHaslunbo3 = false;
	window.isHaslunbo4 = false;
	window.isHaslunbo5 = false;
	window.isHaslunbo6 = false;
	window.isHasQuan_front = false; // 认证前全屏（图片）
	window.isHasQuan_center = false; // 认证中全屏（图片）
	window.isHasQuan_end = false; // 认证后全屏（图片）
	window.isHasQuan_front_v = false; // 认证前全屏（视频）
	window.isHasQuan_center_v = false; // 认证中全屏（视频）
	window.isHasQuan_end_v = false; // 认证后全屏（视频）
	window.isHasFloatNotice = false; // 浮动广告

	window.timeQuan_front = 10;
	window.timeQuan_center = 10;
	window.timeQuan_end = 10;
	window.questWatiTime = 0;
	/* 存在后台广告的情况下，初始化系统广告（登录前） */
	function initNotice_Option() {
		for (var i = 0, k=noticeJSON.length; i < k; i++) {
			var portalpageaddr = noticeJSON[i].portalpageaddr; //
			var liststyle = noticeJSON[i].liststyle; // 广告类型
			var nurl = noticeJSON[i].nurl; // 广告链接
			var notice_img1 = noticeJSON[i].message; // 广告图片
			var notice_type = noticeJSON[i].type // 广告类型
			var notice_pottype = noticeJSON[i].poptype // 弹出广告时间段
			var notice_title = noticeJSON[i].title; // 广告标题
			var notice_id = noticeJSON[i].id; // 广告Id
			var notice_listtime = noticeJSON[i].listtime; // 广告时长
			if (nurl == 'null' || nurl == '' || nurl == 'undefined') {
				nurl = "";
			} else {
				nurl = 'href="' + nurl + '"';
			}
			if (liststyle == "3" && notice_type == '2') {
				// 轮播广告
				if (portalpageaddr == "1") {
					$("#notice_pic1").append("<li time="+ notice_listtime + "><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					isHaslunbo1 = true;
					if(window.console){
						console.log("存在轮播广告1");
						$("#logoDiv").show();
					}
					$("#notice_logo").attr("src",notice_img1);
				}
				if (portalpageaddr == "2") {
					$("#notice_pic2").append("<li time="+ notice_listtime + "><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					isHaslunbo2 = true;
					if(window.console){
						console.log("存在轮播广告2");
					}
				}
				if (portalpageaddr == "3") {
					$("#notice_pic3").append("<li><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					isHaslunbo3 = true;
					if(window.console){
						console.log("存在轮播广告3");
					}
				}
				if (portalpageaddr == "4") {
					$("#notice_pic4").append("<li><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					isHaslunbo4 = true;
					if(window.console){
						console.log("存在轮播广告4");
					}
				}
				if (portalpageaddr == "5") {
					$("#notice_pic5").append("<li><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					isHaslunbo5 = true;
					if(window.console){
						console.log("存在轮播广告5");
					}
				}
				if (portalpageaddr == "6") {
					$("#notice_pic6").append("<li><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					isHaslunbo6 = true;
					if(window.console){
						console.log("存在轮播广告6");
					}

				}
			} else if (liststyle == "0") {
				// 文字广告
				var notices = '';
				if(nurl!=''){// 已定义url
					notices = "<a " + nurl + " target=" + '"_blank"' + " style='float:left;'>"+notice_title+"</a>";
				}else{
					notices = "<a  onclick='showNoticeInfo(this)'  target='_blank' title="+notice_title+">" + notice_title+"</a><div class='noticeInfo'><br><pre style='padding-left:5px;'>"+notice_img1+"</pre><br><br></div>";
				}

				if (portalpageaddr == '1') {
					$("#notice_message1").empty();
					$("#notice_message1").append(notices);
					if(window.console){
						console.log("存在文字广告1");
					}
				} else if (portalpageaddr == '2') {
					$("#notice_message2").empty();
					$("#notice_message2").append(notices);
					if(window.console){
						console.log("存在文字广告2");
					}
				} else if (portalpageaddr == '3') {
					$("#notice_message3").empty();
					$("#notice_message3").append(notices);
					if(window.console){
						console.log("存在文字广告3");
					}
				} else if (portalpageaddr == '4') {
					$("#notice_message4").empty();
					$("#notice_message4").append(notices);
					if(window.console){
						console.log("存在文字广告4");
					}
				} else if (portalpageaddr == '5') {
					$("#notice_message5").empty();
					$("#notice_message5").append(notices);
					if(window.console){
						console.log("存在文字广告5");
					}
				} else if (portalpageaddr == '6') {
					$("#notice_message6").empty();
					$("#notice_message6").append(notices);
					if(window.console){
						console.log("存在文字广告6");
					}
				}
			} else if (liststyle == "2" && notice_type == '2' && notice_pottype == '0' && $("#act").val() != 'LOGINSUCC') {
				// 认证前，全屏广告，图片
				$("#notice_pic_first").show();
				$("#notice_pic_first").css("position", "fixed");
				$("#notice_pic_first").css("top", "0px");
				$("#notice_pic_first").css("left", "0px");
				$("#notice_first").append("<li><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				isHasQuan_front = true;
				timeQuan_front = notice_listtime;
				window.questWatiTime = notice_listtime*1000;
				if(window.console){
					console.log("存在认证前全屏广告（图片）");
				}
			} else if (liststyle == "2" && notice_type == '2' && notice_pottype == '2' && $("#act").val() != 'LOGINSUCC') {
				// 认证中，全屏广告，图片
				$("#notice_pic_center").css("position", "fixed");
				$("#notice_pic_center").css("top", "0px");
				$("#notice_pic_center").css("left", "0px");
				$("#notice_center").append("<li style='width:100%;height:100%;'><a style='width:100%;height:100%;' onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img style='width:100%;height:100%;' src=" + '"' + notice_img1 + '"' + "/></a></li>");
				isHasQuan_center = true;
				timeQuan_center = notice_listtime;
				if(window.console){
					console.log("存在认证中全屏广告（图片）");
				}
			} else if (liststyle == "2" && notice_type == '3' && notice_pottype == '0' && $("#act").val() != 'LOGINSUCC') {
				// 认证前，全屏广告，视频
				$("#first_allscreen").show();
				$("#first_allscreen").css("position", "fixed");
				$("#first_allscreen,#first_allscreen_desc").css("width", clientWidth);
				$("#first_allscreen,#first_allscreen_desc").css("height", clientHeight);
				$("#first_allscreen").css("top", "0px");
				$("#first_allscreen").css("left", "0px");
				$("#first_allscreen_desc").append('<li style="width:' + clientWidth + 'px;height:' + clientHeight + 'px"><video muted width="' + clientWidth + 'px" height="' + clientHeight + 'px" id="videoPlay" autoplay="autoplay" loop="loop"><source id="videoPlay1" src="' + notice_img1.split(",")[0] + '" type="video/ogg"><source id="videoPlay2" src="' + notice_img1.split(",")[1] + '" type="video/mp4"></video></li>');
				isHasQuan_front_v = true;
				timeQuan_front = notice_listtime;
				window.questWatiTime = notice_listtime*1000;
				// 点击移除属性播放声音，达到自动播放效果
				document.body.addEventListener('mousedown', function(){
					var vdo = $('#videoPlay')[0]; //jquery
					if (vdo) vdo.muted = false;
				}, false);
				if(window.console){
					console.log("存在认证前全屏广告（视频）");
				}
			} else if (liststyle == "2" && notice_type == '3' && notice_pottype == '2' && $("#act").val() != 'LOGINSUCC') {
				// 认证中，全屏广告，视频
				$("#center_allscreen").css("position", "fixed");
				$("#center_allscreen,#center_allscreen_desc").css("width", clientWidth);
				$("#center_allscreen,#center_allscreen_desc").css("height", clientHeight);
				$("#center_allscreen").css("top", "0px");
				$("#center_allscreen").css("left", "0px");
				$("#center_allscreen_desc").append('<li style="width:' + clientWidth + 'px;height:' + clientHeight + 'px"><video muted width="' + clientWidth + 'px" height="' + clientHeight + 'px" id="videoPlay" autoplay="autoplay" loop="loop"><source id="videoPlay1" src="' + notice_img1 + '" type="video/ogg"><source id="videoPlay2" src="' + notice_img1 + '" type="video/mp4"></video></li>');
				isHasQuan_center_v = true;
				timeQuan_center = notice_listtime;
				// 点击移除属性播放声音，达到自动播放效果
				document.body.addEventListener('mousedown', function(){
					var vdo = $('#videoPlay')[0]; //jquery
					if (vdo) vdo.muted = false;
				}, false);
				if(window.console){
					console.log("存在认证中全屏广告（视频）");
					}
			} else if (liststyle == "2" && notice_type == '2' && notice_pottype == '1' && $("#auth_success").length > 0) {
				// 认证后，全屏广告，图片
				$("#notice_pic_end").show();
				$("#notice_pic_end").css("position", "fixed");
				$("#notice_pic_end").css("top", "0px");
				$("#notice_pic_end").css("left", "0px");
				$("#notice_pic_end").append("<li><a onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				isHasQuan_end = true;
				timeQuan_end = notice_listtime;
				if(window.console){
					console.log("存在认证后全屏广告（图片）");
					}
			} else if (liststyle == "2" && notice_type == '3' && notice_pottype == '1' && $("#auth_success").length > 0) {
				// 认证后，全屏广告，视频
				$("#end_allscreen").show();
				$("#end_allscreen").css("position", "fixed");
				$("#end_allscreen,#end_allscreen_desc").css("width", clientWidth);
				$("#end_allscreen,#end_allscreen_desc").css("height", clientHeight);
				$("#end_allscreen").css("top", "0px");
				$("#end_allscreen").css("left", "0px");
				$("#end_allscreen").append('<li style="width:' + clientWidth + 'px;height:' + clientHeight + 'px"><video muted width="' + clientWidth + 'px" height="' + clientHeight + 'px" id="videoPlay" autoplay="autoplay" loop="loop"><source id="videoPlay1" src="' + notice_img1 + '" type="video/ogg"><source id="videoPlay2" src="' + notice_img1 + '" type="video/mp4"></video></li>');
				isHasQuan_end_v = true;
				timeQuan_end = notice_listtime;
				// 点击移除属性播放声音，达到自动播放效果
				document.body.addEventListener('mousedown', function(){
					var vdo = $('#videoPlay')[0]; //jquery
					if (vdo) vdo.muted = false;
				}, false);
				if(window.console){
					console.log("存在认证后全屏广告（视频）");
					}
			} else if (liststyle == "4" && notice_type == '2') {
				// 平台投放
				if (portalpageaddr == "1") {
					$("#notice_pic1").append("<li><a " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					if(window.console){
						console.log("存在平台广告1");
						$("#logoDiv").show();
					}
				}
				if (portalpageaddr == "2") {
					$("#notice_pic2").append("<li><a " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					if(window.console){
						console.log("存在平台广告2");
					}
				}
				if (portalpageaddr == "3") {
					$("#notice_pic3").append("<li><a " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					if(window.console){
						console.log("存在平台广告3");
					}
				}
				if (portalpageaddr == "4") {
					$("#notice_pic4").append("<li><a " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					if(window.console){
						console.log("存在平台广告4");
					}
				}
				if (portalpageaddr == "5") {
					$("#notice_pic5").append("<li><a " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					if(window.console){
					console.log("存在平台广告5");
					}
				}
				if (portalpageaddr == "6") {
					$("#notice_pic6").append("<li><a " + nurl + " target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					if(window.console){
					console.log("存在平台广告6");
					}
				}
			} else if (liststyle == "7") {
				if (!isHasFloatNotice) {
					$("#floatNotice").show();
					//$("#floatNotice").append('<a style="width:100%;height:100%;" ' + nurl + ' target="_blank"><img style="width:100%;height:100%;" src="' + notice_img1 + '"/></a>');

					$("#floatNotice").append("<a style=‘width:100%;height:100%;’  onclick=" + '"sendNoticeInfo(this,' + "'" + notice_id + "','" + notice_title + "','" + liststyle + "','" + notice_pottype + "'" + ')"' + " id=" + '"' + notice_id + "_" + notice_title + '"' + " " + nurl + " target=" + '"_blank"' + "><img style='width:100%;height:100%;' src=" + '"' + notice_img1 + '"' + "/></a>");




					isHasFloatNotice = true;
					var itl = setInterval('floatAD()', delay);
					if(window.console){
						console.log("存在浮动广告");
					}
				}
			}
		}
		if (isHasQuan_front) {
			new timingAllScreen(timeQuan_front, 2);
		}
		if (isHasQuan_center) {
		}
		if (isHasQuan_end && $("#auth_success").length > 0) {
			new timingAllScreen(timeQuan_end, 3);
		}
		if (isHasQuan_front_v) {
			new timingAllScreen(timeQuan_front, 0);
		}
		if (isHasQuan_center_v) {
		}
		if (isHasQuan_end_v && $("#auth_success").length > 0) {
			new timingAllScreen(timeQuan_end, 1);
		}
	}

	/* 如果没有广告内容加载，则尝试加载设置好的内嵌广告（不支持设置点击图片超链接） */
	function initNotice_Default() {
		if (!isHaslunbo1) {
			var notice1_childs = $("#notice_pic1").children();
			 $("#notice_pic1_box").height(0);
			if (notice1_childs.length <= 0) {
				$("input[name='notice_pic_loop1']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_pic1").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
					$("#notice_logo").attr("src",notice_img1);
				});
			}
			if (notice1_childs.length > 0) {
				if(window.console){
					console.log("加载默认轮播广告1:" + notice1_childs.length);
					}
			}
		}

		if (!isHaslunbo2) {
			var notice2_childs = $("#notice_pic2").children();
			$("#notice_pic2_box").height(0); //隐藏广告
			if (notice2_childs.length <= 0) {
				$("input[name='notice_pic_loop2']").each(function() {
					var notice_img1 = $(this).val();
					var dom_obj = "<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>";
					$("#notice_pic2").append(dom_obj);
				});
			}
			if (notice2_childs.length > 0) {
				if(window.console){
					console.log("加载默认轮播广告2:" + notice2_childs.length);
					}
			}
		}
		if (!isHaslunbo3) {
			var notice3_childs = $("#notice_pic3").children();
			if (notice3_childs.length <= 0) {
				$("input[name='notice_pic_loop3']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_pic3").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				});
			}

			if (notice3_childs.length > 0) {
				if(window.console){
					console.log("加载默认轮播广告3:" + notice3_childs.length);
					}
			}
		}

		if (!isHaslunbo4) {
			var notice4_childs = $("#notice_pic4").children();
			if (notice4_childs.length <= 0) {
				$("input[name='notice_pic_loop4']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_pic4").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				});
			}

			if (notice4_childs.length > 0) {
				if(window.console){
					console.log("加载默认轮播广告4:" + notice4_childs.length);
					}
			}
		}

		if (!isHaslunbo5) {
			var notice5_childs = $("#notice_pic5").children();
			if (notice5_childs.length <= 0) {
				$("input[name='notice_pic_loop5']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_pic5").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				})
			}

			if (notice5_childs.length > 0) {
				if(window.console){
					console.log("加载默认轮播广告5:" + notice5_childs.length);
					}
			}
		}

		if (!isHaslunbo6) {
			var notice6_childs = $("#notice_pic6").children();
			if (notice6_childs.length <= 0) {
				$("input[name='notice_pic_loop6']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_pic6").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				});
			}

			if (notice6_childs.length > 0) {
				if(window.console){
					console.log("加载默认轮播广告6:" + notice6_childs.length);
					}
			}
		}

		if (!isHasQuan_front && !isHasQuan_front_v && $("#auth_success").length == 0) {
			var notice_first = $("#notice_first").children();
			if (notice_first.length <= 0) {
				$("input[name='notice_pic_screendefault1']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_first").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				});
			}
			if ($("#notice_first").children().length > 0) {
				if(window.console){
				console.log("加载默认认证前全屏广告（图片）:" + $("#notice_first").children().length);
					}
				$("#notice_pic_first").show();
				$("#notice_pic_first").css("position", "fixed");
				$("#notice_pic_first").css("top", "0px");
				$("#notice_pic_first").css("left", "0px");
				new timingAllScreen(10, 2);
			}
		}

		if (!isHasQuan_end && !isHasQuan_end_v && $("#auth_success").length > 0) {
			var notice_end = $("#notice_end").children();
			if (notice_end.length <= 0) {
				$("input[name='notice_pic_screendefault3']").each(function() {
					var notice_img1 = $(this).val();
					$("#notice_end").append("<li><a target=" + '"_blank"' + "><img src=" + '"' + notice_img1 + '"' + "/></a></li>");
				});
			}
			if ($("#notice_end").children().length > 0) {
				if(window.console){
					console.log("加载默认认证后全屏广告（图片）:" + $("#notice_end").children().length);
					}

				$("#notice_pic_end").show();
				$("#notice_pic_end").css("position", "fixed");
				$("#notice_pic_end").css("top", "0px");
				$("#notice_pic_end").css("left", "0px");
				new timingAllScreen(5, 3);
			}
		}

		if (!isHasFloatNotice) {
			var floatNum = 0;
			$("input[name='notice_pic_float']").each(function() {
				if (floatNum == 0) {
					var notice_img1 = $(this).val();
					$("#floatNotice").append('<img style="width:100%;height:100%;" src="' + notice_img1 + '"/>');
					if(window.console){
						console.log("加载默认浮动广告");
					}
					var itl = setInterval('floatAD()', delay);
				}
				++floatNum;
			});
		}
	}

	function initNotice() {
		initNotice_Option(); // 加载自定义广告
		initNotice_Default(); // 加载默认广告
	}

	/* 初始化页面设置（参数，属性） */
	function initPara() {
		initNotice(); // 初始化页面广告
		setTimeout("initQustoin()",window.questWatiTime);// 初始化问卷
		$("#goLoginForm").attr("action", "/webauth.do");
		$("#goLoginForm").attr("method", "post");
	}
	initPara();
});

/* 设置加载轮播广告 */
jQuery(function($) {
	if ($("#notice_pic1").children().length > 0) {
		var notice_box1_width = $("#notice_pic1_box").parent().width();
		var notice_box1_height = $("#notice_pic1_box").parent().height();
		$('#notice_pic1_box').slideBox({
			hideBottomBar : true,
			width : notice_box1_width,
			height : notice_box1_height
		});
		if ($("#notice_pic1").children().length <= 0) {
			$('#notice_pic1_box').width(notice_box1_width);
			$('#notice_pic1_box').height(notice_box1_height);
		}
	}

	if ($("#notice_pic2").children().length > 0) {
		var notice_box2_width = $("#notice_pic2_box").parent().width();
		var notice_box2_height = $("#notice_pic2_box").parent().height();
		$('#notice_pic2_box').slideBox({
			hideBottomBar : true,
			width : notice_box2_width,
			height : notice_box2_height
		});
		if ($("#notice_pic2").children().length <= 0) {
			$('#notice_pic2_box').width(notice_box2_width);
			$('#notice_pic2_box').height(notice_box2_height);
		}
	}

	if ($("#notice_pic3").children().length > 0) {
		var notice_box3_width = $("#notice_pic3_box").parent().width();
		var notice_box3_height = $("#notice_pic3_box").parent().height();
		$('#notice_pic3_box').slideBox({
			hideBottomBar : true,
			width : notice_box3_width,
			height : notice_box3_height
		});
		if ($("#notice_pic3").children().length <= 0) {
			$('#notice_pic3_box').width(notice_box3_width);
			$('#notice_pic3_box').height(notice_box3_height);
		}
	}

	if ($("#notice_pic4").children().length > 0) {
		var notice_box4_width = $("#notice_pic4_box").parent().width();
		var notice_box4_height = $("#notice_pic4_box").parent().height();
		$('#notice_pic4_box').slideBox({
			hideBottomBar : true,
			width : notice_box4_width,
			height : notice_box4_height
		});
		if ($("#notice_pic4").children().length <= 0) {
			$('#notice_pic4_box').width(notice_box4_width);
			$('#notice_pic4_box').height(notice_box4_height);
		}
	}

	if ($("#notice_pic5").children().length > 0) {
		var notice_box5_width = $("#notice_pic5_box").parent().width();
		var notice_box5_height = $("#notice_pic5_box").parent().height();
		$('#notice_pic5_box').slideBox({
			hideBottomBar : true,
			width : notice_box5_width,
			height : notice_box5_height
		});
		if ($("#notice_pic5").children().length <= 0) {
			$('#notice_pic5_box').width(notice_box5_width);
			$('#notice_pic5_box').height(notice_box5_height);
		}
	}

	if ($("#notice_pic6").children().length > 0) {
		var notice_box6_width = $("#notice_pic6_box").parent().width();
		var notice_box6_height = $("#notice_pic6_box").parent().height();
		$('#notice_pic6_box').slideBox({
			hideBottomBar : true,
			width : notice_box6_width,
			height : notice_box6_height
		});
		if ($("#notice_pic6").children().length <= 0) {
			$('#notice_pic6_box').width(notice_box6_width);
			$('#notice_pic6_box').height(notice_box6_height);
		}
	}

	if ($("#notice_first").children().length > 0) {
		var notice_first_width = clientWidth;
		var notice_first_height = clientHeight;
		$('#notice_pic_first').slideBox({
			hideBottomBar : true,
			width : notice_first_width,
			height : notice_first_height
		});
		if ($("#notice_first").children().length <= 0) {
			$('#notice_pic_first').width(notice_first_width);
			$('#notice_pic_first').height(notice_first_height);
		}
	}

	if ($("#notice_end").children().length > 0) {
		var notice_end_width = clientWidth;
		var notice_end_height = clientHeight;
		$('#notice_pic_end').slideBox({
			hideBottomBar : true,
			width : notice_end_width,
			height : notice_end_height
		});
		if ($("#notice_end").children().length <= 0) {
			$('#notice_pic_end').width(notice_first_width);
			$('#notice_pic_end').height(notice_first_height);
		}
	}
});

/* 初始化元素设置（公有） */
$(function() {
	$("#userId").show();
	$("#userId").focus();

	// 获取密码元素的控制
	if ($("#listgetpass").val() == '0') {
		$("#getpasswd").hide();
		$("#getpasswd_Con").hide();
	} else {
		$("#getpasswd").show();
		$("#getpasswd_Con").show();
	}

	// QQ登录初始化
	var urlParameter = $("#urlParameter").val();
	if ($("#listqqauth").val() == '1') {
		$("#qqSwitch").show();
	} else {
		$("#qqSwitch").hide();
	}
	// 微博初始化
	if ($("#listwbauth").val() == '1') {
		$("#wbSwitch").show();
	} else {
		$("#wbSwitch").hide();
	}

	/* 充值按钮 */
	if($("#onlinepayvalue").val() == '1'){
		$("#recharge").show();
	}else{
		$("#recharge").hide();
	}

	function showWxSwitch_Block() {
		$(".wxSwitch_block").each(function() {
			$(this).css("display", "block");
		});
	}

	// 微信初始化
	if ($("#listwxauth").val() == '1') {
		$("#wxSwitch").show();
		showWxSwitch_Block()
	} else if ($("#listwxsysauth").val() == '1') {
		$("#wxSwitch").show();
		showWxSwitch_Block();
	} else if ($("#listwxwifiauth").val() == '1') {
		$("#wxSwitch").show();
		showWxSwitch_Block();
	} else {
		$("#wxSwitch").hide();
	}
	// 获取密码按钮初始化
	if ($("#listgetpass").val() == '0') {
		$("#getpasswd").hide();
	} else {
		$("#getpasswd").show();
	}
	// 一键上网
	if ($("#auth_type").val() == '1') {
		$("#quickAuth").show();
	} else if ($("#auth_type").val() == '0') {
		$("#quickAuth").hide();
	}
	/*无感知*/
	if($("#recordmac").val() == '0'){
		$("#maca").hide();
	}else{
		$("#maca").show();
	}
	// 无感知点击认证
	if ($("#listbindmac").val() == '2') {
		if ($("#userId").length == 0) {
			$("#goLoginForm").append('<input id="userId" type="hidden" name="userId" value="' + $("#userid2").val() + '"/>');
		} else {
			$("#userId").val($("#userid2").val());
		}
		if ($("#passwd").length == 0) {
			$("#goLoginForm").append('<input id="passwd" type="hidden" name="passwd" value="' + $("#passwd2").val() + '"/>');
		} else {
			$("#passwd").val($("#passwd2").val());
		}
	}

	$("#userLogin").hide();
});

/* 私有初始化函数 */
var init_private = function() {
	if ($("#listwbauth").val() == '0' && $("#listwxauth").val() == '0' && $("#listqqauth").val() == '0') {
		$("#thirdLogin").hide();
	}
}
init_private();

/* 记录点击广告函数 */
function sendNoticeInfo(obj, id, title, liststyle, poptype) {
	if(window.console){
		console.log("点击广告，保存记录");
					}
	var areaId = $("#areaId").val();
	var templatetype = $("#terminalType").val();
	$.ajax({
		url : "/writeNoticeOperation.do",
		type : "POST",
		contentType : "application/x-www-form-urlencoded; charset=utf-8",
		data : {
			id : id,
			title : title,
			liststyle : liststyle,
			poptype : poptype,
			areaId : areaId,
			templatetype : templatetype
		}
	});
}

function dealGetPassSMS() {
	var count = 15;
	var getpasswdDesc = $("#getpasswd").text();
	$("#getpasswd").attr("disabled", true);
	var terval = setInterval(function() {
		--count;
		var d = new Date();
		if (count == 0) {
			$("#getpasswd").text(getpasswdDesc);
			$("#getpasswd").attr("disabled", false);
			clearTimeout(terval);
			return false;
		}
		$("#getpasswd").text(count + "S");
	}, 1000);
};

/* 获取短信登录消息 */
$("#getAuthMessUrl").bind("click", function() {
	if ($("#getAuthMessUrl").attr("disabled") == 'disabled') {
		return false;
	}
	$("#getAuthMessUrl").attr("disabled", "disabled");
	var userId = $("#userId").val();
	var groupId = $("#groupId").val();
	var pageid = $("#pageid").val();
	var areaId = $("#areaId").val();
	var wlanacip = $("#wlanacip").val();
	var wlanacname = $("#wlanacname").val();
	var vlanid = $("#vlanid").val();
	var mac = $("#mac").val();
	var ssid = $("#ssid").val();
	var wlanuserip = $("#wlanuserip").val();
    var operatorastrict = $("#operatorastrict").val();
	if ($("#userId").val() != "") {
		var userId = document.getElementById("userId").value;
//		var checkphone = /^(?:13\d|15\d|17\d|19\d|18[0123456789]|19[0123456789])-?\d{5}(\d{3}|\*{3})$/;
//		if (!checkphone.test(userId)) {
//			$.tooltip('请输入正确的手机号', tripFailTime, false);
//			$("#getAuthMessUrl").removeAttr("disabled");
//			return false;
//		}

		if (userId.length != 11) {
			$.tooltip('请输入正确的手机号', tripFailTime, false);
			$("#getAuthMessUrl").removeAttr("disabled");
			return false;
		}

		// 获取模版ID
		var id = $("#pageid").val();
		// 截取url获得所需参数
		var URLParams = new Array();
		var aParams = document.location.search.substr(1).split('&');
		for (i = 0; i < aParams.length; i++) {
			var aParam = aParams[i].split('=');
			URLParams[aParam[0]] = aParam[1];
		}
		// 判断参数与传参
		var wlanacname = URLParams["wlanacname"];
		if (wlanacname == null) {
			var wlanacname = "";
		}
		var wlanuserip = URLParams["wlanuserip"];
		if (wlanuserip == null) {
			var wlanuserip = "";
		}
		var wlanacip = URLParams["wlanacip"]
		if (wlanacip == null) {
			var wlanacip = "";
		}
		var vlanid = URLParams["vlanid"];
		if (vlanid == null) {
			var vlanid = "";
		}
		var ssid = URLParams["ssid"];
		if (ssid == null) {
			var ssid = "";
		}
		$.ajax({
			url : "/urlAuth.do",
			type : "POST",
			data : {
				userId : userId,
				id : id,
				wlanacname : wlanacname,
				vlanid : vlanid,
				ssid : ssid,
				wlanacip : wlanacip,
				mac : mac,
				wlanuserip : wlanuserip
			},
			dataType : "json",
			success : function(json) {
				switch (json.check) {
					case 0:
						$.tooltip('对不起！此次获取短信验证消息失败！请稍后再试！', tripFailTime, false);
						$("#getAuthMessUrl").removeAttr("disabled");
						break;
					case 1:
						break;
					case 6:
						$.tooltip('当前账户已被限制，请联系系统管理员！', tripFailTime, false);
						break;
				}
			},
			error : function(msg) {
				$.tooltip('发送短信错误，请稍后再试!', tripFailTime, false);
				$("#getAuthMessUrl").removeAttr("disabled");
			}
		});
	} else {
		$.tooltip('请先填写手机号', tripFailTime, false);
		$("#getAuthMessUrl").removeAttr("disabled");
		return false;
	}
});

/* limt_operator */
function checkLimt(mobile, allowType){
	if(allowType == ''|| typeof(allowType) == "undefined" || allowType.length == 0){
		$.tooltip('您的手机号码不允许使用', tripFailTime, false);
			$("#getAuthMessUrl").removeAttr("disabled");
		return false;
	}
//	var  isChinaMobile = /^134[0-8]\\d{7}$|^(?:13[5-9]|147|15[01-27-89]|178|18[23-478])\d{8}$/; //移动
	var  isChinaMobile = /^134[0-9]\\d{7}$|^(?:13[5-9]|147|15[0-9]|178|18[0-9]|19[0-9])\d{8}$/; //移动
	var isChinaUnion = /^(?:13[0-2]|145|15[56]|176|18[56])\d{8}$/; //向联通
	var isChinaTelcom = /^(?:133|153|177|19[0-9]|18[0-9])\d{8}$/; // 电信方面没给出答复
	var isOtherTelphone = /^170([059])\d{7}$/;//其他运营商
	var mobileType = '3', hint = '';
	if(isChinaMobile.test(mobile)){// 移动
		mobileType = '0';
		hint = '移动';
	}else if(isChinaTelcom.test(mobile)){
		mobileType = '1';
		hint = '电信';
	}else if(isChinaUnion.test(mobile)){
		mobileType = '2';
		hint = '联通';
	}else { //if(isChinaTelcom.test(mobile))
		mobileType = '3';
		hint = '其它';
	}
	var typeArr = allowType.split(',');
	for(i =0;i<typeArr.length; i++){
		if(typeArr[i] ==mobileType){
			return true;
		}
	}
	$.tooltip('暂未开通'+hint+'用户支持!', tripFailTime, false);
			$("#getAuthMessUrl").removeAttr("disabled");
		return false;
}

	/* 获取密码 */
	$("#getpasswd").on("click", function() {
		if ($("#getpasswd").attr("disabled") == 'disabled') {
			return false;
		}
		var userId = $("#userId").val();//这个是帐号,在非微信应用中，也是手机号

		//是微信中发短信，此应用只发短信
		var sendSmsOnly="0";//为0时
		var  wxcheckmobile = $("#wxcheckmobile").val()
		if(wxcheckmobile != ''){
			var openId = $("#openId").val();
			if(typeof openId != "undefined" && openId != undefined)
			userId = openId;//这个是帐号,在微信应该中是以openid为帐号
			sendSmsOnly="1";
		}

		var accountMobile = $("#userId").val();//这个是手机号
		var passwd = $("#passwd");//密码id
		var groupId = $("#groupId").val();
		var pageid = $("#pageid").val();	// 获取模版ID
		var areaId = $("#areaId").val();
		var wlanacip = $("#wlanacip").val();
		var wlanacname = $("#wlanacname").val();
		var vlanid = $("#vlan").val();
		var ssid = $("#ssid").val();
		var wlanuserip =  $("#wlanuserip").val();
		var operatorastrict  = $("#operatorastrict").val();
		if (accountMobile == "") {
			$.tooltip('请先填写手机号', tripFailTime, false);
			return false;
		}

//			var checkphone = /^(?:13\d|15\d|17\d|19\d|18[0123456789]|19[0123456789])-?\d{5}(\d{3}|\*{3})$/;
//			if (!checkphone.test(accountMobile)) {
//				$.tooltip('请输入正确的手机号', tripFailTime, false);
//				return false;
//			}
			if (accountMobile.length != 11) {
				$.tooltip('请输入正确的手机号', tripFailTime, false);
				return false;
			}
			if(!checkLimt(accountMobile, operatorastrict)){
				return false;
			}


			// 截取url获得所需参数
			var URLParams = new Array();
			var aParams = document.location.search.substr(1).split('&');
			for (i = 0; i < aParams.length; i++) {
				var aParam = aParams[i].split('=');
				URLParams[aParam[0]] = aParam[1];
			}
			// 判断参数与传参
			if(wlanacname =='' || wlanacname==null){
				 wlanacname = URLParams["wlanacname"];
				if (wlanacname == null) {
					 wlanacname = "";
				}
			}

			if(vlanid =='' || vlanid==null){
				 vlanid = URLParams["vlanid"];
				if (vlanid == null) {
					 vlanid = "";
				}
			}
			if(ssid =='' || ssid==null){
				ssid = URLParams["ssid"];
				if (ssid == null) {
					 ssid = "";
				}
			}

			dealGetPassSMS();
			if(window.console){
				console.log("userId:" + userId +",accountMobile:" + accountMobile +" ,  pageid:"+pageid+ " , wlanacname:" + wlanacname + " , vlanid:" + vlanid + " , ssid:" + ssid+" , wlanuserip:"+wlanuserip );
			}
		//		alert("userId:" + userId +",sendSmsOnly:"+sendSmsOnly+",accountMobile:" + accountMobile +" , pageid:"+pageid+ " , wlanacname:" + wlanacname + " , vlanid:" + vlanid + " , ssid:" + ssid+" , wlanuserip:["+wlanuserip+']');

			$.ajax({
					url : "/sendSms.do",
					type : "POST",
					data : {
						userId : userId,
						accountMobile:accountMobile,
						sendSmsOnly : sendSmsOnly,
						pageId : pageid,
						wlanacname : wlanacname,
						vlanid : vlanid,
						ssid : ssid,
						wlanuserip : wlanuserip
					},
					dataType : "json",
					success : function(json) {
						switch (json.check) {
							case "0":
								$.tooltip('发送成功', tripFailTime, false);
								if(json.passwd != '' && typeof json.passwd !="undefined" && json.passwd != undefined){
									alert("已自动填充密码，您的密码是"+json.passwd);
									passwd.val(json.passwd);
								}
								break;
							case "1":
								$.tooltip('发送失败,页面不存在', tripFailTime, false);
								break;
							case "2":
								$.tooltip('超过最大获取次数', tripFailTime, false);
								break;
							case "3":
								$.tooltip('组织结构不存在', tripFailTime, false);
								break;
							case "4":
								$.tooltip('超出当天最大短信发送数', tripFailTime, false);
								break;
							case "5":
								$.tooltip('超出当月最大短信发送数', tripFailTime, false);
								break;
							case "6":
								$.tooltip('短信发送失败', tripFailTime, false);
								break;
							case "7":
								$.tooltip('帐号不存在，不允许开户', tripFailTime, false);
								break;
							case "8":
								$.tooltip('手机号码不合法', tripFailTime, false);
								break;
							case "9":
								$.tooltip('该帐号还没有绑定手机号码', tripFailTime, false);
								break;
							case "10":
								$.tooltip('套餐组不存在', tripFailTime, false);
								break;
							case "11":
								$.tooltip('超过允许开户数', tripFailTime, false);
								break;
							case "12":
								$.tooltip('该手机号码输入格式不合法，请重新输入', tripFailTime, false);
								break;
							case "13":
								$.tooltip('该手机号码已注册，请勿重覆注册', tripFailTime, false);
								break;
							case "14":
								$.tooltip('超过授权开户数', tripFailTime, false);
								break;
							case "15":
								$.tooltip('该手机号码已绑定账号，请直接输入密码登录', tripFailTime, false);
								break;
							case "16":
								$.tooltip('该手机号码不允许短信认证，请直接输入密码登录', tripFailTime, false);
								break;
						}
					},
					error : function(json) {
						$.tooltip('发送短信错误，请稍后再试!', tripFailTime, false);
					}
			});


	});



	//微信内跳转认证
	function wxbindauth(){
			var pageId=$("#pageid").val();
			var initIp=$("#wlanuserip").val();
			var wlanuserip=ip2int(initIp);//在URL链接中直接传递IP有一定风险，可以修改IP格式
		    //alert(wlanuserip);
			//alert(_int2iP(wlanuserip));
			var wlanacname=$("#wlanacname").val();
			var wlanacip=$("#wlanacip").val();
			var ssid=$("#ssid").val();
			var vlan=$("#vlan").val();
			var url="/wechatOauthCheckMobile.do"+"?pageId="+pageId+"&wlanuserip="+wlanuserip+"&wlanacname="+wlanacname+"&wlanacip="+wlanacip+"&ssid="+ssid+"&vlan="+vlan;

			window.location.href=url;
	}
	// 普通from提交
	function comFromSubmit(){
		$("#command").submit();
	}

	//在微信内绑定手机号码
	$("#mobileCheckBind").on("click",function(){
		var  userId = $("#userId").val(),
				passwd = $("#passwd").val(),
				openId = $("#openId").val();
		var ismustgz = $("#ismustgz").val();
		if(userId==""||passwd==""){
			$.tooltip('手机号和验证码不能为空', tripFailTime, false);
			return false;
		}
		$.ajax({
			url : '/checkUserMobile.do',
				data : {
					openId : openId,
					mobile : userId,
					passwd : passwd
					},
				type : 'POST',
				dataType : 'json',
				success :function(rst){
					switch(rst.check){
						case 0:
							$.tooltip('绑定成功,正在认证，请稍等...', tripFailTime, false);
							if(ismustgz!= '2'){
								 wxbindauth();
							}else{
								comFromSubmit()
							}

							break;
						case 1:
								$.tooltip('校验的帐号或手机号码不能为空', tripFailTime, false);
							break;
						case 2:
								$.tooltip('绑定的用户帐号不存在', tripFailTime, false);
							break;
						case 3:
								$.tooltip('手机号码已被绑定', tripFailTime, false);
							break;
						case 4:
								$.tooltip('输入的短信验证码不匹配', tripFailTime, false);
							break;
						case 5:
								$.tooltip('处理异常,请联系管理员', tripFailTime, false);
							break;
					}
				},error : function(rst){
					$.tooltip('异常啦,请联系管理员!', tripFailTime, false);
				//	alert('提交问卷失败');
				}
		});
	});


	/* 记住密码 */
	var isRemind = $("#isRemind").val(), remInfo = $("#remInfo");
	function initRmind(){
		if(remInfo.is(".divCheckBoxNoSel")){
			 remInfo.toggleClass("divCheckBoxSel");
			 remInfo.toggleClass("divCheckBoxNoSel");
		}
	}
	/* 微信浏览器 */
	function is_Wx(){
		var ua = navigator.userAgent.toLowerCase();
		if(ua.match(/MicroMessenger/i)=="micromessenger") {
			return true;
		} else {
			return false;
		}
	}


/* 认证处理 */
$(function() {
	var once = 1;
	if(isRemind == '1'){ // 记住密码
		initRmind();
	}
	window.isTermsCheck = 1;
	if ($("#termsDesc").length == 0 && $("#termsDesc1").length > 0) {
		if(window.console){
			console.log("阅读条款方案1");
		}
		isTermsCheck = 2;
	} else if ($("#termsDesc").length == 0 && $("#termsDesc1").length == 0) {
		if(window.console){
			console.log("阅读条款方案2");
		}
		isTermsCheck = 2;
	} else if ($("#termsDesc").length > 0 && $("#termsDesc1").length == 0) {
		if(window.console){
			console.log("阅读条款方案3");
		}
		isTermsCheck = 1;
	}
	if(window.console){
		console.log("阅读条款：" + isTermsCheck);
	}
	$("#termsDesc").bind("click", function() {
		isTermsCheck = isTermsCheck + 1;
	});

	$("#termsDesc1").bind("click", function() {
		isTermsCheck = isTermsCheck + 1;
	});

	$("#openWxFixed").bind("click", function() {
		$("#notice_pic_first").remove();
		$("#end_allscreen").remove();
		$("#openWxFixed").hide();
	});

	/* 提交表单处理 */
	function subCheckParam() {
		// 普通登录，需要验证登录信息
		var  termsDesc = $("#termsDesc"), termsDesc1 = $("#termsDesc1"), termsDesc2 = $("#termsDesc2"), remInfo = $("#remInfo"), isRemind = $("#isRemind");
		if ($("#loginType").val() == '') {
			if ($("#userId").val() == "") {
				$.tooltip('未填写用户帐号', tripFailTime, false);
				$("#userId").focus();
				return false;
			}
			if ($("#passwd").val() == "") {
				$.tooltip('未填写密码', tripFailTime, false);
				$("#passwd").focus();
				return false;
			}
			if(termsDesc.is(".divCheckBoxNoSel") || termsDesc1.is(".divCheckBoxNoSel") || termsDesc2.is(".divCheckBoxNoSel")){
				$.tooltip('未确认阅读上网服务条款', tripFailTime, false);
				return false;
			}
			if(remInfo.is(".divCheckBoxSel")){
				isRemind.val('1');
			}else{
				isRemind.val('0');
			}
		}

		// 如果是WISPr WIFI协议，则不进行普通认证处理
		if ($("#portalVer").val() == '3') {
			$("#loginType").val("wispr");
		}

		if (isHasQuan_center) {
			$("#notice_pic_center").show();
			if ($("#notice_center").children().length > 0) {
				var notice_center_width = clientWidth;
				var notice_center_height = clientHeight;
				if(window.console){
				console.log("认证中图片，width：" + notice_center_width + ",height:" + notice_center_height);
					}
				if ($("#notice_center").children().length <= 0) {
					$('#notice_pic_center').width(notice_center_width);
					$('#notice_pic_center').height(notice_center_height);
				}
			}

			new timingAllScreen(timeQuan_center, 4);
		} else {

			$.tooltip('正在认证中,请稍后!', tripFailTime, false);
			$("#submitForm").attr("disabled",true);
			$("#submitForm").css("pointer-events","none");
			var urlPam = $("#urlParameter").val();
			$("#goLoginForm").attr("action", "/webauth.do?" + urlPam).submit();
		}
	}
	/* 快速认证 */
	$("#quickAuth").bind("click", function() {
		if ($("#userId").length == 0) {
			$("#goLoginForm").append('<input id="userId" type="hidden" name="userId" value="' + $("#userid1").val() + '"/>');
		} else {
			$("#userId").val($("#userid1").val());
		}
		if ($("#passwd").length == 0) {
			$("#goLoginForm").append('<input id="passwd" type="hidden" name="passwd" value="' + $("#passwd1").val() + '"/>');
		} else {
			$("#passwd").val($("#passwd1").val());
		}

		/* 开通免费上网 */
		if ($("#listbindmac").val() != '2' && $("#auth_type").val() == '1') {
			$("#userId").val($("#userid1").val());
			$("#passwd").val($("#passwd1").val());
		}

		limitSubmit();
	});

	/* 限制点击次数 */
	function limitSubmit(){
		if(once == 1){
			once ++;
			subCheckParam();
		}else{
				$.tooltip('慢点儿,你点得太快啦!', tripFailTime, false);
				once ++;
		}
		    setTimeout( function() {
				once = 1;

			}, 7000 );
	}

	// 点击登录处理
	$("#submitForm").on("click", function() {
		limitSubmit();

	});

	// 点击微信登录处理
	/*
	$("#wxSwitch").on("click", function() {
		alert("wxSwitch click");
		if ($("#terminalType").val() != '2') {
			$("#wxContainer").show();
			$("#userContainer").hide();
		}
		$("#loginType").val("weixin");
	});

	// 点击充值
	$("#recharge").on("click",function(){


		window.location.href = "/self/cardCharge.do";
	});
	*/
	// 点击微薄登录处理
	$("#wbSwitch").on("click", function() {
		window.location.href = $("#wbUrl").val();
	});

	/* qq登录 */
	$("#qqSwitch").on("click", function() {
		window.location.href = $("#wbUrl").val();
	});

	// 点击用户登录的处理
	$("#userLogin").on("click", function() {
		$("#wxContainer").hide();
		$("#userContainer").show();
		$("#loginType").val("");
	});

	// 跳转用户自助页面
	$("#goUserSelfHelp").on("click", function() {
		window.location.href = "/login.do";
	});

	$(document).keyup(function(e) {
		var curKey = e.which;
		if (curKey == 13) {
			limitSubmit();
		}
	});
});
