import {
  Component,
  OnInit,
  Input,
  Output,
  EventEmitter,
  ViewChild,
  ElementRef,
  AfterViewInit,
  AfterViewChecked,
} from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { SelectItem, MessageService } from "primeng/api";
import { ConfirmationService } from 'primeng/api';
import { environment } from "src/environments/environment";
import { AppInjector } from "../app.module";

export abstract class BasePageComponent {
  // number formats
  numberFormat = environment.numberFormat;
  numberFormatNoDecimal = environment.numberFormatNoDecimal;

  //date formats
  dateTimeFormat = environment.dateTimeFormat;
  dateFormat = environment.dateFormat;
  dateFormatWithDay = environment.dateFormatWithDay;

  stPrimaryColor = "pcg2"; // [pcg, pcg2 ,red, purple, yellow, pink, deep-purple, indigo, blue, light-blue, cyan, teal, green, light-green, lime, amber, orange, deep-orange, brown, grey, blue-grey, mdb-color]
  stPrimaryLightColor1 = null; //  #ef5350
  stPrimaryLightColor2 = null; //  #e57373
  stPrimaryLightColor3 = null; // #ef9a9a
  stPrimaryLightColor4 = null; // #ffcdd2
  stPrimaryLightColor5 = null; //  #ffebee

  stPrimaryDarkColor1 = null; // #e53935
  stPrimaryDarkColor2 = null; // #d32f2f
  stPrimaryDarkColor3 = null; // #c62828
  stPrimaryDarkColor4 = null; // #b71c1c

  stPrimaryAccentColor1 = null; // #ff8a80
  stPrimaryAccentColor2 = null; // #ff5252
  stPrimaryAccentColor3 = null; // #ff1744
  stPrimaryAccentColor4 = null; // #d50000

  stGradientColor = "aqua"; // purple,blue,aqua, peach

  // theme related colors

  stWhiteColor = "#fff";
  stBlackColor = "#000";
  stTransparent = "transparent";

  stPrimaryHexColor = "";
  stPrimaryLightHexColor1 = null; //  #ef5350
  stPrimaryLightHexColor2 = null; //  #e57373
  stPrimaryLightHexColor3 = null; // #ef9a9a
  stPrimaryLightHexColor4 = null; // #ffcdd2
  stPrimaryLightHexColor5 = null; //  #ffebee

  stPrimaryDarkHexColor1 = null; // #e53935
  stPrimaryDarkHexColor2 = null; // #d32f2f
  stPrimaryDarkHexColor3 = null; // #c62828
  stPrimaryDarkHexColor4 = null; // #b71c1c

  stPrimaryAccentHexColor1 = null; // #ff8a80
  stPrimaryAccentHexColor2 = null; // #ff5252
  stPrimaryAccentHexColor3 = null; // #ff1744
  stPrimaryAccentHexColor4 = null; // #d50000

  protected confirmationService: ConfirmationService;
  protected messageService: MessageService;
  public isLoading:boolean;
  public loadingTarget:string;
  constructor() {
    this.confirmationService = AppInjector.get(ConfirmationService);
    this.messageService = AppInjector.get(MessageService);
    this.setColorTheme();
  }

  setColorTheme() {
    if (this.stPrimaryColor == "pcg") {
      this.stPrimaryLightColor1 = "pcg-light-1";
      this.stPrimaryLightColor2 = "pcg-light-2";
      this.stPrimaryLightColor3 = "pcg-light-3";
      this.stPrimaryLightColor4 = "pcg-light-4";
      this.stPrimaryLightColor5 = "pcg-light-5";

      this.stPrimaryDarkColor1 = "pcg-dark-1";
      this.stPrimaryDarkColor2 = "pcg-dark-2";
      this.stPrimaryDarkColor3 = "pcg-dark-3";
      this.stPrimaryDarkColor4 = "pcg-dark-3";
    } else if (this.stPrimaryColor == "pcg2") {
      this.stPrimaryLightColor1 = "pcg2-light-1";
      this.stPrimaryLightColor2 = "pcg2-light-2";
      this.stPrimaryLightColor3 = "pcg2-light-3";
      this.stPrimaryLightColor4 = "pcg2-light-4";
      this.stPrimaryLightColor5 = "pcg2-light-5";

      this.stPrimaryDarkColor1 = "pcg2-dark-1";
      this.stPrimaryDarkColor2 = "pcg2-dark-2";
      this.stPrimaryDarkColor3 = "pcg2-dark-3";
      this.stPrimaryDarkColor4 = "pcg2-dark-4";

      this.stPrimaryAccentColor1 = "pcg2-accent-1";
      this.stPrimaryAccentColor2 = "pcg2-accent-2";
      this.stPrimaryAccentColor3 = "pcg2-accent-3";
      this.stPrimaryAccentColor4 = "pcg2-accent-4";
    } else {
      this.stPrimaryLightColor1 = this.stPrimaryColor + " lighten-1";
      this.stPrimaryLightColor2 = this.stPrimaryColor + " lighten-2";
      this.stPrimaryLightColor3 = this.stPrimaryColor + " lighten-3";
      this.stPrimaryLightColor4 = this.stPrimaryColor + " lighten-4";
      this.stPrimaryLightColor5 = this.stPrimaryColor + " lighten-5";

      this.stPrimaryDarkColor1 = this.stPrimaryColor + " darken-1";
      this.stPrimaryDarkColor2 = this.stPrimaryColor + " darken-2";
      this.stPrimaryDarkColor3 = this.stPrimaryColor + " darken-3";
      this.stPrimaryDarkColor4 = this.stPrimaryColor + " darken-4";

      this.stPrimaryAccentColor1 = this.stPrimaryColor + " accent-1";
      this.stPrimaryAccentColor2 = this.stPrimaryColor + " accent-2";
      this.stPrimaryAccentColor3 = this.stPrimaryColor + " accent-3";
      this.stPrimaryAccentColor4 = this.stPrimaryColor + " accent-4";
    }
    this.setThemeRelatedColors(this.stPrimaryColor);
  }

  setThemeRelatedColors(currentThemeColor: string) {
    switch (currentThemeColor) {
      case "pcg":
        this.stPrimaryHexColor = "#5cdb95";
        this.stPrimaryLightHexColor1 = "#71e0a3";
        this.stPrimaryLightHexColor2 = "#86e4b0";
        this.stPrimaryLightHexColor3 = "#9be9be";
        this.stPrimaryLightHexColor4 = "#9be9be";
        this.stPrimaryLightHexColor5 = "#9be9be";

        this.stPrimaryDarkHexColor1 = "#47d687";
        this.stPrimaryDarkHexColor2 = "#32d27a";
        this.stPrimaryDarkHexColor3 = "#c62828";
        this.stPrimaryDarkHexColor4 = "#2ac06e";

        this.stPrimaryAccentHexColor1 = "#ff8a80";
        this.stPrimaryAccentHexColor2 = "#ff5252";
        this.stPrimaryAccentHexColor3 = "#ff1744";
        this.stPrimaryAccentHexColor4 = "#d50000";
        break;
      case "pcg2":
        this.stPrimaryHexColor = "#034ea2";
        this.stPrimaryLightHexColor1 = "#0357b5";
        this.stPrimaryLightHexColor2 = "#0461c9";
        this.stPrimaryLightHexColor3 = "#046adc";
        this.stPrimaryLightHexColor4 = "#0473ef";
        this.stPrimaryLightHexColor5 = "#0d7dfb";

        this.stPrimaryDarkHexColor1 = "#03458f";
        this.stPrimaryDarkHexColor2 = "#023b7b";
        this.stPrimaryDarkHexColor3 = "#023268";
        this.stPrimaryDarkHexColor4 = "#022955";

        this.stPrimaryAccentHexColor1 = "#469cfc";
        this.stPrimaryAccentHexColor2 = "#3391fb";
        this.stPrimaryAccentHexColor3 = "#2087fb";
        this.stPrimaryAccentHexColor4 = "#0d7dfb";
        break;
      case "red":
        this.stPrimaryHexColor = "#f44336";
        this.stPrimaryLightHexColor1 = "#ef5350";
        this.stPrimaryLightHexColor2 = "#e57373";
        this.stPrimaryLightHexColor3 = "#ef9a9a";
        this.stPrimaryLightHexColor4 = "#ffcdd2";
        this.stPrimaryLightHexColor5 = "#ffebee";

        this.stPrimaryDarkHexColor1 = "#e53935";
        this.stPrimaryDarkHexColor2 = "#d32f2f";
        this.stPrimaryDarkHexColor3 = "#c62828";
        this.stPrimaryDarkHexColor4 = "#b71c1c";

        this.stPrimaryAccentHexColor1 = "#ff8a80";
        this.stPrimaryAccentHexColor2 = "#ff5252";
        this.stPrimaryAccentHexColor3 = "#ff1744";
        this.stPrimaryAccentHexColor4 = "#d50000";
        break;
      case "pink":
        this.stPrimaryHexColor = "#e91e63";
        this.stPrimaryLightHexColor1 = "#ec407a";
        this.stPrimaryLightHexColor2 = "#f06292";
        this.stPrimaryLightHexColor3 = "#f48fb1";
        this.stPrimaryLightHexColor4 = "#f8bbd0";
        this.stPrimaryLightHexColor5 = "#fce4ec";

        this.stPrimaryDarkHexColor1 = "#d81b60";
        this.stPrimaryDarkHexColor2 = "#c2185b";
        this.stPrimaryDarkHexColor3 = "#ad1457";
        this.stPrimaryDarkHexColor4 = "#880e4f";

        this.stPrimaryAccentHexColor1 = "#ff80ab";
        this.stPrimaryAccentHexColor2 = "#ff4081";
        this.stPrimaryAccentHexColor3 = "#f50057";
        this.stPrimaryAccentHexColor4 = "#c51162";
        break;
      case "purple":
        this.stPrimaryHexColor = "#9c27b0";
        this.stPrimaryLightHexColor1 = "#ab47bc";
        this.stPrimaryLightHexColor2 = "#ba68c8";
        this.stPrimaryLightHexColor3 = "#ce93d8";
        this.stPrimaryLightHexColor4 = "#e1bee7";
        this.stPrimaryLightHexColor5 = "#f3e5f5";

        this.stPrimaryDarkHexColor1 = "#8e24aa";
        this.stPrimaryDarkHexColor2 = "#7b1fa2";
        this.stPrimaryDarkHexColor3 = "#6a1b9a";
        this.stPrimaryDarkHexColor4 = "#4a148c";

        this.stPrimaryAccentHexColor1 = "#ea80fc";
        this.stPrimaryAccentHexColor2 = "#e040fb";
        this.stPrimaryAccentHexColor3 = "#d500f9";
        this.stPrimaryAccentHexColor4 = "#aa00ff";
        break;
      case "deep-purple":
        this.stPrimaryHexColor = "#673ab7";
        this.stPrimaryLightHexColor1 = "#7e57c2";
        this.stPrimaryLightHexColor2 = "#9575cd";
        this.stPrimaryLightHexColor3 = "#b39ddb";
        this.stPrimaryLightHexColor4 = "#d1c4e9";
        this.stPrimaryLightHexColor5 = "#ede7f6";

        this.stPrimaryDarkHexColor1 = "#5e35b1";
        this.stPrimaryDarkHexColor2 = "#512da8";
        this.stPrimaryDarkHexColor3 = "#4527a0";
        this.stPrimaryDarkHexColor4 = "#311b92";

        this.stPrimaryAccentHexColor1 = "#b388ff";
        this.stPrimaryAccentHexColor2 = "#7c4dff";
        this.stPrimaryAccentHexColor3 = "#651fff";
        this.stPrimaryAccentHexColor4 = "#6200ea";
        break;
      case "indigo":
        this.stPrimaryHexColor = "#3f51b5";
        this.stPrimaryLightHexColor1 = "#5c6bc0";
        this.stPrimaryLightHexColor2 = "#7986cb";
        this.stPrimaryLightHexColor3 = "#9fa8da";
        this.stPrimaryLightHexColor4 = "#c5cae9";
        this.stPrimaryLightHexColor5 = "#e8eaf6";

        this.stPrimaryDarkHexColor1 = "#3949ab";
        this.stPrimaryDarkHexColor2 = "#303f9f";
        this.stPrimaryDarkHexColor3 = "#283593";
        this.stPrimaryDarkHexColor4 = "#1a237e";

        this.stPrimaryAccentHexColor1 = "#8c9eff";
        this.stPrimaryAccentHexColor2 = "#536dfe";
        this.stPrimaryAccentHexColor3 = "#3d5afe";
        this.stPrimaryAccentHexColor4 = "#304ffe";
        break;
      case "blue":
        this.stPrimaryHexColor = "#2196f3";
        this.stPrimaryLightHexColor1 = "#42a5f5";
        this.stPrimaryLightHexColor2 = "#64b5f6";
        this.stPrimaryLightHexColor3 = "#90caf9";
        this.stPrimaryLightHexColor4 = "#bbdefb";
        this.stPrimaryLightHexColor5 = "#e3f2fd";

        this.stPrimaryDarkHexColor1 = "#1e88e5";
        this.stPrimaryDarkHexColor2 = "#1976d2";
        this.stPrimaryDarkHexColor3 = "#1565c0";
        this.stPrimaryDarkHexColor4 = "#0d47a1";

        this.stPrimaryAccentHexColor1 = "#82b1ff";
        this.stPrimaryAccentHexColor2 = "#448aff";
        this.stPrimaryAccentHexColor3 = "#2979ff";
        this.stPrimaryAccentHexColor4 = "#2962ff";
        break;
      case "light-blue":
        this.stPrimaryHexColor = "#03a9f4";
        this.stPrimaryLightHexColor1 = "#29b6f6";
        this.stPrimaryLightHexColor2 = "#4fc3f7";
        this.stPrimaryLightHexColor3 = "#81d4fa";
        this.stPrimaryLightHexColor4 = "#b3e5fc";
        this.stPrimaryLightHexColor5 = "#e1f5fe";

        this.stPrimaryDarkHexColor1 = "#039be5";
        this.stPrimaryDarkHexColor2 = "#0288d1";
        this.stPrimaryDarkHexColor3 = "#0277bd";
        this.stPrimaryDarkHexColor4 = "#01579b";

        this.stPrimaryAccentHexColor1 = "#l80d8ff";
        this.stPrimaryAccentHexColor2 = "#40c4ff";
        this.stPrimaryAccentHexColor3 = "#00b0ff";
        this.stPrimaryAccentHexColor4 = "#0091ea";
        break;
      case "cyan":
        this.stPrimaryHexColor = "#00bcd4";
        this.stPrimaryLightHexColor1 = "#26c6da";
        this.stPrimaryLightHexColor2 = "#4dd0e1";
        this.stPrimaryLightHexColor3 = "#80deea";
        this.stPrimaryLightHexColor4 = "#b2ebf2";
        this.stPrimaryLightHexColor5 = "#e0f7fa";

        this.stPrimaryDarkHexColor1 = "#00acc1";
        this.stPrimaryDarkHexColor2 = "#0097a7";
        this.stPrimaryDarkHexColor3 = "#00838f";
        this.stPrimaryDarkHexColor4 = "#006064";

        this.stPrimaryAccentHexColor1 = "#84ffff";
        this.stPrimaryAccentHexColor2 = "#18ffff";
        this.stPrimaryAccentHexColor3 = "#00e5ff";
        this.stPrimaryAccentHexColor4 = "#00b8d4";
        break;
      case "teal":
        this.stPrimaryHexColor = "#009688";
        this.stPrimaryLightHexColor1 = "#26a69a";
        this.stPrimaryLightHexColor2 = "#4db6ac";
        this.stPrimaryLightHexColor3 = "#80cbc4";
        this.stPrimaryLightHexColor4 = "#b2dfdb";
        this.stPrimaryLightHexColor5 = "#e0f2f1";

        this.stPrimaryDarkHexColor1 = "#00897b";
        this.stPrimaryDarkHexColor2 = "#00796b";
        this.stPrimaryDarkHexColor3 = "#00695c";
        this.stPrimaryDarkHexColor4 = "#004d40";

        this.stPrimaryAccentHexColor1 = "#a7ffeb";
        this.stPrimaryAccentHexColor2 = "#64ffda";
        this.stPrimaryAccentHexColor3 = "#1de9b6";
        this.stPrimaryAccentHexColor4 = "#00bfa5";
        break;
      case "green":
        this.stPrimaryHexColor = "#4caf50";
        this.stPrimaryLightHexColor1 = "#66bb6a";
        this.stPrimaryLightHexColor2 = "#81c784";
        this.stPrimaryLightHexColor3 = "#a5d6a7";
        this.stPrimaryLightHexColor4 = "#c8e6c9";
        this.stPrimaryLightHexColor5 = "#e8f5e9";

        this.stPrimaryDarkHexColor1 = "#43a047";
        this.stPrimaryDarkHexColor2 = "#388e3c";
        this.stPrimaryDarkHexColor3 = "#2e7d32";
        this.stPrimaryDarkHexColor4 = "#1b5e20";

        this.stPrimaryAccentHexColor1 = "#b9f6ca";
        this.stPrimaryAccentHexColor2 = "#69f0ae";
        this.stPrimaryAccentHexColor3 = "#00e676";
        this.stPrimaryAccentHexColor4 = "#00c853 ";
        break;
      case "light-green":
        this.stPrimaryHexColor = "#8bc34a";
        this.stPrimaryLightHexColor1 = "#9ccc65";
        this.stPrimaryLightHexColor2 = "#aed581";
        this.stPrimaryLightHexColor3 = "#c5e1a5";
        this.stPrimaryLightHexColor4 = "#dcedc8";
        this.stPrimaryLightHexColor5 = "#f1f8e9";

        this.stPrimaryDarkHexColor1 = "#7cb342";
        this.stPrimaryDarkHexColor2 = "#689f38";
        this.stPrimaryDarkHexColor3 = "#558b2f";
        this.stPrimaryDarkHexColor4 = "#33691e";

        this.stPrimaryAccentHexColor1 = "#ccff90";
        this.stPrimaryAccentHexColor2 = "#b2ff59";
        this.stPrimaryAccentHexColor3 = "#76ff03";
        this.stPrimaryAccentHexColor4 = "#64dd17";
        break;
      case "lime":
        this.stPrimaryHexColor = "#cddc39";
        this.stPrimaryLightHexColor1 = "#d4e157";
        this.stPrimaryLightHexColor2 = "#dce775";
        this.stPrimaryLightHexColor3 = "#e6ee9c";
        this.stPrimaryLightHexColor4 = "#f0f4c3";
        this.stPrimaryLightHexColor5 = "#f9fbe7";

        this.stPrimaryDarkHexColor1 = "#c0ca33";
        this.stPrimaryDarkHexColor2 = "#afb42b";
        this.stPrimaryDarkHexColor3 = "#9e9d24";
        this.stPrimaryDarkHexColor4 = "#827717";

        this.stPrimaryAccentHexColor1 = "#f4ff81";
        this.stPrimaryAccentHexColor2 = "#eeff41";
        this.stPrimaryAccentHexColor3 = "#c6ff00";
        this.stPrimaryAccentHexColor4 = "#aeea00";
        break;
      case "yellow":
        this.stPrimaryHexColor = "#ffeb3b";
        this.stPrimaryLightHexColor1 = "#ffee58";
        this.stPrimaryLightHexColor2 = "#fff176";
        this.stPrimaryLightHexColor3 = "#fff59d";
        this.stPrimaryLightHexColor4 = "#fff9c4";
        this.stPrimaryLightHexColor5 = "#fffde7";

        this.stPrimaryDarkHexColor1 = "#fdd835";
        this.stPrimaryDarkHexColor2 = "#fbc02d";
        this.stPrimaryDarkHexColor3 = "#f9a825";
        this.stPrimaryDarkHexColor4 = "#f57f17";

        this.stPrimaryAccentHexColor1 = "#ffff8d";
        this.stPrimaryAccentHexColor2 = "#ffff00";
        this.stPrimaryAccentHexColor3 = "#ffea00";
        this.stPrimaryAccentHexColor4 = "#ffd600";
        break;
      case "amber":
        this.stPrimaryHexColor = "#ffc107";
        this.stPrimaryLightHexColor1 = "#ffca28";
        this.stPrimaryLightHexColor2 = "#ffd54f";
        this.stPrimaryLightHexColor3 = "#ffe082";
        this.stPrimaryLightHexColor4 = "#ffecb3";
        this.stPrimaryLightHexColor5 = "#fff8e1";

        this.stPrimaryDarkHexColor1 = "#ffb300";
        this.stPrimaryDarkHexColor2 = "#ffa000";
        this.stPrimaryDarkHexColor3 = "#ff8f00";
        this.stPrimaryDarkHexColor4 = "#ff6f00";

        this.stPrimaryAccentHexColor1 = "#ffe57f";
        this.stPrimaryAccentHexColor2 = "#ffd740";
        this.stPrimaryAccentHexColor3 = "#ffc400";
        this.stPrimaryAccentHexColor4 = "#ffab00";
        break;
      case "orange":
        this.stPrimaryHexColor = "#ff9800";
        this.stPrimaryLightHexColor1 = "#ffa726";
        this.stPrimaryLightHexColor2 = "#ffb74d";
        this.stPrimaryLightHexColor3 = "#ffcc80";
        this.stPrimaryLightHexColor4 = "#ffe0b2";
        this.stPrimaryLightHexColor5 = "#fff3e0";

        this.stPrimaryDarkHexColor1 = "#fb8c00";
        this.stPrimaryDarkHexColor2 = "#f57c00";
        this.stPrimaryDarkHexColor3 = "#ef6c00";
        this.stPrimaryDarkHexColor4 = "#e65100";

        this.stPrimaryAccentHexColor1 = "#ffd180";
        this.stPrimaryAccentHexColor2 = "#ffab40";
        this.stPrimaryAccentHexColor3 = "#ff9100";
        this.stPrimaryAccentHexColor4 = "#ff6d00 ";
        break;
      case "deep-orange":
        this.stPrimaryHexColor = "#ff5722";
        this.stPrimaryLightHexColor1 = "#ff7043";
        this.stPrimaryLightHexColor2 = "#ff8a65";
        this.stPrimaryLightHexColor3 = "#ffab91";
        this.stPrimaryLightHexColor4 = "#ffccbc";
        this.stPrimaryLightHexColor5 = "#fbe9e7";

        this.stPrimaryDarkHexColor1 = "#f4511e";
        this.stPrimaryDarkHexColor2 = "#e64a19";
        this.stPrimaryDarkHexColor3 = "#d84315";
        this.stPrimaryDarkHexColor4 = "#bf360c";

        this.stPrimaryAccentHexColor1 = "#ff9e80";
        this.stPrimaryAccentHexColor2 = "#ff6e40";
        this.stPrimaryAccentHexColor3 = "#ff3d00";
        this.stPrimaryAccentHexColor4 = "#dd2c00";
        break;
      case "brown":
        this.stPrimaryHexColor = "#795548";
        this.stPrimaryLightHexColor1 = "#8d6e63";
        this.stPrimaryLightHexColor2 = "#a1887f";
        this.stPrimaryLightHexColor3 = "#bcaaa4";
        this.stPrimaryLightHexColor4 = "#d7ccc8";
        this.stPrimaryLightHexColor5 = "#efebe9";

        this.stPrimaryDarkHexColor1 = "#6d4c41";
        this.stPrimaryDarkHexColor2 = "#5d4037";
        this.stPrimaryDarkHexColor3 = "#4e342e";
        this.stPrimaryDarkHexColor4 = "#3e2723";

        this.stPrimaryAccentHexColor1 = "";
        this.stPrimaryAccentHexColor2 = "";
        this.stPrimaryAccentHexColor3 = "";
        this.stPrimaryAccentHexColor4 = "";
        break;
      case "grey":
        this.stPrimaryHexColor = "#9e9e9e";
        this.stPrimaryLightHexColor1 = "#bdbdbd";
        this.stPrimaryLightHexColor2 = "#e0e0e0";
        this.stPrimaryLightHexColor3 = "#eeeeee";
        this.stPrimaryLightHexColor4 = "#f5f5f5";
        this.stPrimaryLightHexColor5 = "#fafafa";

        this.stPrimaryDarkHexColor1 = "#757575";
        this.stPrimaryDarkHexColor2 = "#616161";
        this.stPrimaryDarkHexColor3 = "#424242";
        this.stPrimaryDarkHexColor4 = "#212121";

        this.stPrimaryAccentHexColor1 = "";
        this.stPrimaryAccentHexColor2 = "";
        this.stPrimaryAccentHexColor3 = "";
        this.stPrimaryAccentHexColor4 = "";
        break;
      case "blue-grey":
        this.stPrimaryHexColor = "#607d8b";
        this.stPrimaryLightHexColor1 = "#78909c";
        this.stPrimaryLightHexColor2 = "#90a4ae";
        this.stPrimaryLightHexColor3 = "#b0bec5";
        this.stPrimaryLightHexColor4 = "#cfd8dc";
        this.stPrimaryLightHexColor5 = "#eceff1";

        this.stPrimaryDarkHexColor1 = "#546e7a";
        this.stPrimaryDarkHexColor2 = "#455a64";
        this.stPrimaryDarkHexColor3 = "#37474f";
        this.stPrimaryDarkHexColor4 = "#263238";

        this.stPrimaryAccentHexColor1 = "";
        this.stPrimaryAccentHexColor2 = "";
        this.stPrimaryAccentHexColor3 = "";
        this.stPrimaryAccentHexColor4 = "";
        break;
      case "mbd-color":
        this.stPrimaryHexColor = "#45526e";
        this.stPrimaryLightHexColor1 = "#59698d";
        this.stPrimaryLightHexColor2 = "#7283a7";
        this.stPrimaryLightHexColor3 = "#929fba";
        this.stPrimaryLightHexColor4 = "#b1bace";
        this.stPrimaryLightHexColor5 = "#d0d6e2";

        this.stPrimaryDarkHexColor1 = "#3b465e";
        this.stPrimaryDarkHexColor2 = "#2e3951";
        this.stPrimaryDarkHexColor3 = "#1c2a48";
        this.stPrimaryDarkHexColor4 = "#1c2331";

        this.stPrimaryAccentHexColor1 = "";
        this.stPrimaryAccentHexColor2 = "";
        this.stPrimaryAccentHexColor3 = "";
        this.stPrimaryAccentHexColor4 = "";
        break;

      default:
        break;
    }
  }
}
