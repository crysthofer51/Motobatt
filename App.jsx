import { useState, useEffect, useRef, useCallback, useMemo } from "react";

/* ─── CONSTANTS ──────────────────────────────────────────────────────── */
const STORAGE_KEY  = "motobatt_data_v2";
const AUTH_KEY     = "mb_auth";
const BIN_ID       = "69a180d5d0ea881f40deb212";
const MASTER_KEY   = "$2a$10$8qgHJMG1n/dUoVHrojybGu4BaSZAJ2ka6EunR8RrZ0QT2SlWzvWtO";
const BIN_URL      = `https://api.jsonbin.io/v3/b/${BIN_ID}`;
const DEALERS_BIN_KEY = "mb_dealers_bin_id";
const CLOUD_NAME   = "dinxl7ohk";
const CLOUD_KEY    = "434413613731325";
const CLOUD_SECRET = "BGOBOqt7zELVL2ycE8SJFlIZjgU";
const LOGO_DEFAULT = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQUAAABLCAIAAAD20QVuAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAs5ElEQVR42u29e7CtV3Ef+Otea32v/Tiv+9SVdCWBHhYGxTxH47EHO4xJqUKNmbIZcMwfM0URBuwxdphgT7CVYFEi9jiupILHCfG4ppJiKimI45QxwYFhsB0g2Mw4CCOEMFjogXTvueec/fpea63u+WPtfe6RrSvuJdi3JO2uU1/t8539fXufvbtX96/7171oNBrhCkSUAAgpAwAYAKkFwEpHnqbLZ1NQDkrxcu9OiGQUSPdiSfdnAEbTYwDgdHsSSS9GWMtavi1ir/D5DEgyg9URgDz518MzSVv58tWVFXrkNnR433R29Tc5ckclWX+La7la9gA6qrBHtF8uoZek2ZP09+lvTpE0gOLSFvSoy+GVezi0PbMyvLVJrOUq2QN0dQnJUhFXD5RAujqufMhKhQ8dy9Mf1ehhAMRHfI08ORzT1a9Ca2NYy1WNl2ipvsogAEFJ0kqedHR5XKmpUliu7iTf9EgQEma9CCdAwhAhXTqMpReSlcthFvdULmsta/nL8Q94CuVLIHv1gPVI5H8xjiL5pkej6SpOFsIqcviEpau4GJslR3QEz6xlLVcBP6z0jyQ5gcOY/lDx+VCnUy4oeYA/A4svcVR1ouk6AYmQLr2NQkmgcuSdXNI+17KWvyz/QAqVQ2VcxvFKhwEMNFkCQw1BQBFpFb+cIzhyBIg0AYbVqyzvvHzDrBBKGV6lldNYy1r+8u1BDqHx0TSrEFTIGMPKURRKzBawEjvLuHzIGzkEisLEOITPKQJjgA07gGMUiSAyhh2RRmmxTrmu5Wr5B4bgCG4GIGAoG8OqFKNAQGwYRAwLqxDQ5edbScFCKlBAWBlQUkQoYvTeM9nM5nnhYtQYgmhgszaGtVxNPC2Hq/YqcQSAEaESSWGMIYgELyEKlAsrZC775obIWoWqKCKpgIQVgJRVEUJQIULftW2M0RhXFkXn/fpbXMtVjJeOVqMvHlUVomTAFBlBTcysss0WIcrlQ15lp5YUigiQqhArkRJksn9grXUuJ2ZjicgC2vc91mSNtVxV//BnA6iEa61lYVHpJfYSBQq2IPTW5HTZ/sEI2T6meoISACKACEJmXI7I2Bg09pFdXuRZCNJ0tct4jafXctXs4UncoWV5DgCaZmGNZlaJxDowAQqJ6rS1l72Ek8KsKttLGK4QBYCgsGzZ5lGk66IP0RiXZYWiX3+La/l2CV0pv3WZLFKrxIrDhV+LnIA+dPPgkTsMKpCgXWDgYK7oBTg5BYAQFQGIEV7gCrQ9QgA7qBa9h4qz1hHi2j+s5Wr5hxUSIAFAykokAEPiojHoHXDqOF7+XXjlf/2SF976/I0BOZ0ZjUvL4Q5QqFk5gKN+BgAL9cILsCplikwFvZjgcy/uvvu//Infve9Tv4/pFDZrnS07qBpoENJn7ucvKy/IACt4RQY7BGmcCMKkAAVWAVgIClY6rP1HBkiJlFkZgICFlp6cIamEqgQSCwCJQZNQ35JNY/EkryzpnQhdfCcsdslGo2dzwefK/AMtNVdAUQCFi2QDUyZ+J/QVuuuej59+5603XKOVmVVQCR0zInKRsXKE2VX2kJLUECJrMgoWsMJCDcgTT0EiWgms0QBYxHEkBDcPwT781fgP/sGjX3oABxHd1nAWoxU28kwtURMCUwcgIlfNhFgpEDyoX65WUkKdURiNhhakAbAK45kDI7AoR1BvBTbaLDgWhlpvuGfqLADNJBgNAAssSw6AqAGgcICKWQBAHELzZUKDOkCEOHJQ9slgSBxJaWLGABCI/BGajDyX/cOKmQdhQNJaQkzw2nS33oafv/d7qvLB7XKvkD6PgEFPiAqhRiHKMyEw19DE40gcD1oteA7kLSKAgAZgS5EE0Hkkga098PxT2//onu/+yb/9H77wCL7ezsXkz3y+hi4/1ZSZUKYjuWxVhjKpACIkRgE1pJYJRiQyVgQWInFQi1XXFEMZSx9OahMPUkhYl9SCxESGshKIFIisTHoID0UVUWmlIbzi3WBFCJBnJXPM5Hl+RQsaoIRE2CNVC5CQOiy2Df7W21/8V14y7P2fZtxogLQAQQjCWLbIqSUFIZUUwAJSAyIlAaUvakmIUphkcom0oYRIYVFje3ObqDh9/emPfPIbM0WkzME8ozOuSlA4aEnqrLATWIGLxobCSGbEEJTICwcFRcogQ0VuVAnRiThhE52JFWQIzZUgRkCeqbfqnaiNBWumIKJI5BnBqLFKBhEkgFMwU8forEanYiUaRKPCIJbMxMLGwog1Kkw9U08UQREkyh6UOiWfPTlv/ha+v1XMS+mTMCoO+L7vNz/wquc99NBniqx1BgTkZUUYKEgJ4ADuSHKKAxLw0hhoBaFx0fNq+jFL8yOAPEPEY3tj1NYHB5OvvPzOY6/8PmQGw3L8zHYNxJFchFNYUjYqrGpUjMIoGyFSIfKgXikGJoENnJADWGGEbDQuFCwOoMgIRlIQReideqcRJEJLAjJRh2U4JMIeCEiQg3pwC2pA3RIZQkjFCtIPqxj0Bp4RGfEIYJPntn9YmdDyEwYDSuCMup/6m98xLB7c3qlz15MgdKiK422raiI4phWEYmXEMvUEoYThKC6VfolPDKkBWMmAAwNEYIUSlDJrMpF2vFlM2/M8HH/8P8wnC2OJn9xH9wxbjwQWcCyWAOKOqEvar0RCqqYX7oV9ZI2UC1lQAHmlCCJSBowQgVRMH7mTZbe6UAquoJ1Vb4QgRIGoB0lkFtJg+shRYYkiyBOgLEKiMEIkpOAAjuAe3BF1hETiJCgp8RLrw9CVpQ+fdfhBV3kPIWEVBkPhFDeezUQeq0paLJADUHSNF2UgU/REKaj1BLBYEKBWOKTmokPWOAGs9mLPA63Oq+RZMZlMhpXRuM9Gr7/+rCP4usuGxTM9pQHlFCsqSeC4nJOgKY+sq7WHFRYEhcRlgghm2QHCgCj1IBUyR7JSoiSRVREY1kYihoICjGerrKRwCKzg6EAhEgvZwJmCiXqGkgotWWSJbsxQElgo0yGr87mNp/kIR0NAkQQMy4qtoVxzrDh/0DqGM+CSYhddUfTaCwwjEoF4zsigDM0ABsLSOSyVnqBJOURIeGUkS9BCOhoM+2ZmSxQ5zpweSI/N8VaIzTN9vgZBSKEkkTiyiQzh9B+zERg1UAdlIoIyQZVs5BA5goIRNhFGU7jEKpnARSBClLyQKECK3FsnzEAkG80A6lSFtGNdZFGNlKIOhnvmzpKSEmAQjLBRUTCprLK0FrBQlxYpTe79WWQS9sqdAx1Om4EKiCgaZlj2e+fbqoIB2hqW1XLsQy0WSEWKJR7ogQzKQqJH0hkXjW3pGaLQ6nNWAJgvpsaY8SibN31WYXpulwmxa78NjJOraQop3cBmBZyUbACnkrwBkzIJkyZbSFkgCERJlEDKUGNizirMnVAQYFlqUBYwNECVV7RIgiV1xCb1qChEYSOHiy1dSqwsiAZklI0YFsfKyRiEZNlysoyZA0H02eUfvqV82aoJaOnQwSQgodKBPMQjt2ADwQK2Fe3KslSBeBAhCkBeuIumCRRBToT6gCiIMTomQEDh4iSN1aed5bBOu9Zbhm8xHm5LB8eXDF6JSERExDlHRG3bAlDVGKOqWmtDCOk4HA67rmNmZiaiLMtUFYCIECUSFamqiFhrAfR9n2UZAO+9qjJzlmXee2NMerIx5vDliIiZjTFE1DQNM8cYY4zpnkSq6IG6dMGFhtuuDG4gpet5gKwULr0pQ5Z5J404Qoxz54L4hkSzaKnOxnrczgdVNxqIs30Y5EzaUuyrzHAXcnEcrOGsjU1DjbfUU1TUxtTgRTS+s0VtMz8MC7PbY9e5RRGbge9HMRaNH0eXtTzQgekcfMytMYaMI6UQ0ZLrIprndLxEgCrzqv8mRTW0gsIsgBohgCJpqn1Gx3Z6MCPBqGLDGqBRtZOYlzybaUbHfNcPho2GelBVF87Vw4EFxWWlR2GUUgyd/DKrEQASWRyn0FsRnypeSiooIl3XxRhPnjx5cHBAREQ0Ho8PDg6YOZnH+fPnT506de7cuZRaSFpbVdXu7u54PBaRxWIxHo/btk1Kn2XZbDYbj5eprRhj3/fGmGRdMUZr7cbGhvd+sVjs7OycP3++KAoRueaaa/b39/M8t9bu7+9nWWYMu8xo37ULf3IMFtRd2wWUDn0HDdjKYBT7c5w5cfqxxUFZjJrZIrPGWo39/NgIMptvOWQZWgAZ9mYX4ErH0G56bBRCi4KQO8QBNCLjHoIIeEItcAVm9YANol9sDoFaMp0CYEKZQx2kr70DMdSCCkxaRGI2RVBrDIHIGKvPrgzTlfdPL/l1SychiuW8Mc1IDDRPziK5Z5AWBfkegyJzxjV1pxzUAQ7eUK+j0F77T3/1D97+k5vO1PNFffx40TbtkXS2UZAgKq3gNgA1UAPJl+7jEs1xbdt+/OMfv/XWW/u+P3HixFe/+tV3vOMdn/rUp1784hffe++9N910U5Zlfd8/8sgj73znO3/nd34nz/OyLJumeetb3/qmN71pe3tbVZ1zBwcHH/jAB973vvcRUd/3bdsOBoNPfvKT1113XVVVXdd575OKJyeTFv5f+7Vf+8Vf/EUReeKJJ3Z2dt761re+4Q1vGAwGo9FoNpv1ff/hD3/43nvvnc5nfe8rgxNb+Mk3v/yV/9WZsrzgzS65lhkUBw8/UP/b3/yTD/87TCffUGXYzcqOIJMsHrzsZfipt/yX12z1x/JyNpvNSH/zE1/9pX8yI4fgG6t4x49/x2tffQt1X49hryex+cDxqJstOE6rUSX5+Dc/8th7f+GxusZ3vxLv+PFX3zR2Nk5C1izqfQMiFq/zcrzdYuNgceyn7/7wFx5ApxxgQ9+xLbvOGhjm8NzFD0tDWI5XIiUGQShEhiLBPkPKajwQQSBgMe8ZMMRN3Um0Li86O4fFuX0eVM//5b//B5M9CGcC9B28bbEcJXA0icrQeOiRFAZqhb4JWSDFNoPBYHNz89y5cydOnHjLW97y0Y9+9Ed/9Edf+MIXtm27WCxSdJQCJ1Xt+/69733vG97whhijcy4p92g0+pmf+ZkXvOAFb37zm1Ok1DRNCCHP89lsNhqNhsPh7u7uaDSqqmo2mznnrLVlWdZ1ba09derUz/7sz772ta8djUbe+9FoVJZl13VvfOMbb7zxxr/5P71lEXrnLzQzjIuDEyNl/oqnfQVCh4xx+/Vbz3vzd778pd3f/aUH96YikVjVmhAbnNnG807vbpqHR0xl1bPmp451/QJ2IFVOmejJnb0w+9QW748GEpzsL2AFJ7YddT4IWm+3bCgiFKAeW+XjFS0onnP9dDhAVY2BZnfq2ZwLMIrrBhXaGj0HNRJjyJyyOmMzFXk29eteKX445Ikh1WoiQUyXuGXLCQAkpCtegMIIqgy9b30IWVFEmFmNaVvk1Qv/+b/4/z70b3DD81lNFoGyRNc8CbkDAlIlCK3wBCnIr3IdT2vo1hpjDg4Ozp07l2WZiLziFa+4++67X/KSl8xms/l8nmXZeDxO0XyWZdbaN73pTT/0Qz80HA6zLDPGqOp8PjfGLBaLV77ylT/xEz9x7NixoiiMMcwsIlVVxRgvXLiQjGo6nW5sbIQQjDHOubquieh1r3vd61//+hR3Oefm83mywxjjnXfe+b++61112wSFZeSMWO92k/3MoxSMBNtuK4v10B181x2jv/r9OH3S9f1U6SDLF9bi5hvHufaom3ChLmGPFcObzzzv5BaiL+ZTbWowoygq1u16koW5yRUFwTd+vgCc9Vp6LQRgTtB44c08miZn63pbn1/Mz3ujYEVhBxIzRIhApVTNSWEQWQNreJY1r1+ZPZCmakEirnAK76Px0UApColyAPVLNKwgRWbJuYwUWYaIUHedK6qiuOH3fnf3H78PAmxun2o7rwRmVNWfQe16tB1PAWUIq7JX9qnseqlv4xA2FEXhnGvblpl/5Ed+5MyZM0VRjMdj7/1kMlHVsiz7vu/7/tWvfnUKtNq2nUwmg8GgLEvnXIIHr3nNax599NEEQhK87rquqqosywaDQXqVuq7zPG+apq7rwWAQQnjVq16VUErXdQmRpycMBoPxeHz77bdby20LIhhjqjIbVVyViD1it9nOstj21aDf3l7c8eLjTzzuizwjim2vQXHimqFx/XDkKAKt9vN5RmFnC5kVV+auwIW9jbq7qZbn9Tjr8mPWwlhQTjWGB/H22rxiL9zkHfcMyrC/2JjRzTr8jpYqcpkXdsXG1sa1073tbnFb7J4/b2xRIcsH1maGK0Q26DjMSZ/b+SVSYUhq3RGyQhDyyljO8aYOFFbOgaBmMdfQ9KGHcYha24yzYuc/fX7vnnd/PQAd8J0vfkEkEEEVXbt6Q2oABq2mLClJmpOZcn2kKwYoP41/SGt227YxxtFoVBTF5uYmEc3n8xDCYDBIALrruizLnHM7Ozt5ns/n87Scv/3tb3/ggQe6rlNVVc2y7K677jpz5sxsNrvrrrtuuummM2fO/NZv/dZ4PN7b26vrerFYvOMd7zh79uw111zz7ne/2znXNM2ZM2fG43EKtPb393/sx37s85///PHjx9u2bZrm2muvvfPOOzc2DQj7s8Ws6+ZB9lvz0BN43z87eOycyzeOzbrdRfjaDc8flIOU8nJZjutuwambdw70YK4+2Bx2lDu+9kx5y6229rMudp3af/S+L//Aaz7xvf/dp//P335wEqpZi4Mau232/n89f8Vdn3/Rf/Oxu//hgxf8Vm+H/8+n8fr/8XPf/Zrfe9Xf+PwXn/B1peZ4NaeN//v3wutet/fXXv3ZH/7h3/7C/eGgwbyb9X1PoUSflS5YUzP557Q9JBhNqpQ4qqBViklAcTkxbzWLSUHlwHKWg2CYlSTa0Re/wj/zd889vkAPdICnExEvWPS3H4Tbuvy2Wq8NsiMyFBili7fiNNZJl9P/CFEJkS+5OMUYU1Joa2srZYSSxwDgnIsxeu+TmqakkPfeew9gc3NzsVg0TXPfffc55/I8T7iZmUMI3/jGN7a3tyeTSYxxOBymEKiqqsFgACCE0HXdaDSaTqdd1w0Gg+R5kn3u7e3t7+8XRXFwcDAcDheLBQMSYj2NxiDPyrIauDy3toiKP30E0RhijkEdl7uP75OCyfSRRXByA5tZz6FlYs5GXrmPwWp33Sm3M0aeoe3dw48XkbPOYj8MPNnRyFZD9H50fu6mCm+PTf3p3hYtMjHYm6PlIQ+h+U4dwu5s0htbbN520KDuOdLOojXlIM8L6zKQ5aCiqjHiWSb2So1BUi2OAoMhbCQDK3NLainlY5f1ZkpF/lnUkrgoh4tZa0bDWbf1znd/6QuPoGNAcWKEd77rg9sj9rEJFrnBwKMi/C8/ZW65Zcwm1HPJOTJZQEkNiTCQCaxyJEQKKk9dgmDmvu8Trs3zPCWLuq5LeGBnZ6eu64SYDyVBgt3d3RQFFUWR7CqlWYkoz/M8z+u6rqoqhOC9jzGmvG3btukmzNw0TZ7n6YbOuYTXiSiFbSlqOjg42NjYaNu2MnlOMIRhVXWzfUNdVoVhibM3Qs050cLoJprrDx7ZjWESrG07P1TccRJnqRuh5Nbvzubb26fV16XLXnTTjZh/kXJkGbijXoMIbGZZO/gQPeW0A+2YvWLKRoxSCAJsW9t770nA0dpgRmVsfN3ozGdogV7EGBe7HhQDe7EOzL04ZifPLsr3t1LdXU5rJZAwwBBDaQ4+PQl3p7pBMbChi43vyYxVT773Pfc/+ACCwFYIHQ6maKddQgkdUGUYefydt+P6szc1zUPKUg3AgQ8zrglUGAWDlBDpkt+GMUZEvPdJI+u6fuihh1760pf+4R/+4cbGRlmWh8klEUklMwApWOr7vuu6EELTNEnFU1iVPExKPT1NHTDJ8rNSTScnk8loNEqXpxoFM0+nU/FEwLzGdHFgMuuImWhjhLf8+A4rL+bnc3v8G4/O/uW/fJQdrKNBXoYG33V7Ucb9MF2QzSeLENxkPKIYZ9tbg1GFNsLHmGdOmCIBIKNqFBIz0jxxhxleqQEcQKq5QoGGAKNYNUIEJQ0GQcizYRholtCzcASgsRAlaHwu55euFGyAfTSIAX2g4v94//0f//fIPYZA3mOUwTECMBoUAEqC6fGqv4q77nq5dY0xPRMMIfrErIyH8djFd66XtGcRSSaRkjl933/0ox+9//77P/ShD02n06SjKcJJluC9L8syeYPhcJgsJJ1J4CFV3JLn8Zce+pRq0unmCXanMymgSg4ny7JU4S6rYWDiwkaLjhsuNRpto9h8uD+rg1EeYBrOP7b/1WkHW2KyeLz15zrFybNOi3m0VrPRnzwSKCvF9B2dP3mdP3U91MLDxsx0FKEwki1DWpI0L52WPFUleKIW3IBrcCSC0WgEvLQKYgFgoRaaQ3NIKVqSlOnX1ET6nOdrXIk9UK8WpAaP7537f+/D7c/DK16El92KFz0Pt96IO+7IqgqTRVswMsUdt+Gn/9YPnDjB8+mjw5Iyi74HMUIIR7abgBASllj2HD+VJM+QdDdxMT772c/+yq/8ygc/+MEQQlVViXmhqnmehxDSM6uqapqmbdsUWaVadQjhkHlxSOV4upy0SIzx0BIOjWSxWIxGo4TmU/XaWhtj8BDO4KoiUPRRRcj3PCxPWTNqOpgcN9y28YOvQ92iGrrc+dtvxmiDi7HNhq6N/ef+CH3oFIG02dyKN98MCGCyXhFArCAxqXN61Q+trCAlvsi7uVhTY4FRGGEjlsVeLMOqhRqBuTim+tnYRf0Xy4ZjhSNE0cGoGEi855fPOrsdOiUDt4n9zj58/thrf/DfOQONuPYY3vfLr97aOphNv1blGjxigLPIDLW9wuAoGXY13tgA4VLr9CGLyTmXYqHf+I3fOH/+/CGV4zC8SfHVZDJh5s3Nzel0mpA0MxdFkcInVU2EpcNg7FK4JfGmEpEpFStUtWma5GTKsgwhJFaVD5110jZSGpBWXTfJCQXnT5zr7/2Fr73pzeM7XjTsdB5o8j3fe+3//sFHpo1oh7MnmUWbppOAWd0Yh7rePT7ISI2iv+UspIF1xkcYykla0pQcT20ky6SdEaeUkaYdyiwQoJ4FrGQESobEkDItG0RXiW9SUCKYgciDn23Dr/7inZ3At9iftGC/eXwBemBU/GlO9y92/6jiRy489oXcosiwMcQv/2+3D4o/Wcy/BN0fj9AukFkYQt9plrlL1AWfLt+aoppUe04J1ul0OhqNjDF1XadEExEluBxC2NraWiwWzJwsYTabZVmWELMxJgU8CSjHSydWDlH1IYRIZ1Lx7uGHH66qKtlJWZaGMCytI5BAg0HUwsKx9vO2n2Hv8enioDaK3CJ3/vpTMF42GLdee/Ka4ydzh2qAU6fN6/973HjtqQxcgqidnT0xKgQcelJmZgIYHhSEoSRCEZAUDhkxgFVYBUMt1EFBiMuM+ZJYCbAHd6tgVZaJRPYgD+p5bQ9X5oAyV5Z2UGTHtjcuPL6rXV0qSs+nBxUO7LkvB9uAPX7h3u84c+r81uix7Y22cF4CLCE3QIDvwIcT/ujPNOte8stI63R6kMKhlCBKvuIwyjfGJLZpoqnGGGezWXIFt956q4i0bZviLlVNxbiEAZ4mWEq3JaIQQt/3IYRDl3LHHXckfJ+oUL5vZ7u7FWFgQYGtEgNWm0GOjQInN4Y7mxsO8A2Grrpu+7hrNfe46eROptTMsJgh+Hhiu4zNzKrPESvtzh4fXreNMna5YY2eCcQL5U4YkVVMp9yBQAikutyKSY3CsjhK5A3qV+reLRteeCHcLofTLAuyAZR2+sPaHq5A+s43dYBqfTDdKMxG7hb7B1UWKdQ2+u7CpFK87U38otvdsa2+a2sJnfeQDoMCfQOJXBYD7+PSGFL8u0pw4dKjlw7X9aTcKU8aQkjqXhRFAgxHge+DDz5YVVVKPZ05c+bnf/7nb7755uRGmqZ54oknvva1rx2ynp7mdZMRJgyTCH8pXrrhhhve8573nD59OlkmAN/6L3/hwX6BNAKayMQAVWzvmPe893nf+aKzewf7fQ/Ho3ZW/sn95wcZnOKm648hRpfBZHCZmc2My7ZCVFCocjqxObz2JHITcht98GAo+0jwjMCIBKEABi0VOoBE+OJMt7hskYYQR5bUoAXyqzg1BVe8AtlGaG0Pl87nEEEExnBKxQSFsDGFoRgKwHpCHwZDeOmDYjyuv/5g89e/H//DG/7KqHjcxGgBVmQGRJAAo4a1UGGCS3hBCUTIMu66jhkil+TPEFEKmVKLQspvJiyROHlJd/M8F5EQAhF95jOfSVy9vu+Lokipp6Io9vb2iqL43Oc+l2jeCV6n/7csy8VicVipCCEURZGytCmn9JGPfCT5Imttch2JWOW9r+v605/+j4t5vzF20xZ24KLLFx4onWQx5ru+2OsIvW45+4I/+I8HXYfe45ZbkVcNl9xT3gSOfH3bne3jNdEVvUEduqy0N964HUX6MHE5AiGAPJW9ZqbabtSGNMGBkTnvtVbuyPZtmAkaMojsPOcdih4ZuaKNMA4xKgBSy5JzLCElpFQtIcXTpPie0/aQgCMAVcQoIQRVGEeRo1A0Ahs5i7CiqWEYBhrbW27Cu/72y6R5cKvs59N5ZvPUJrbcolFdIm4IQQSqqeCHEMRaC4J1l3w/aW3OsiwV0VKBuSzLS50XkV/91V/90Ic+NBgMmHmxWGxvb6eoZmNj4/d///ff9a53qWqC2oeFtr7v8zxPxbiqqkajUdd14/F4f38/Kf2v//qvf+ADH0gJrgSjU8U6z/P77rvv7r/398jYWe89oeMi2DPendlvdyZhPENxviUe3ij5bZ/5o+63P/bY188jH2F0gjavOXng84ZOa3Hr+//F137oR//43n/42b1w+nw96O31yM9snzodgV4lq8AOJjvh9ZqD2bEL080+njBuC4AIREQ1EikzWcfGcFT0cmzWn+rk+qjXzhaVAG2PcpDxspvXrH4YavCsm67+bTPuxFqDIpWqRFQV1qinlJBgI8ZoFIYoooKUm0Z/8L8tjx+bNK1Mzs1OHatmdb1ECgqokQT1VjhBCJq+SJ84F4BZNuj9+fdTVVWK4xeLxWFhOHErnvJ8nud93999991f/OIX3/a2t508efKRRx7Z2dl59NFHP/axj/3cz/1c27abm5uqeu7cuWPHjqULVXV7e3tvby9xpSaTSQqujh8/3jSNtXYymdxzzz2PPfbYG9/4xhtuuCH5Cu/9Pffc8/73v78PPrK3houhPD4fP7Q/PjYYgkULaUGw+aPnzn/i39/3O789fegx5CO714brXvDCOW324WzGmE26R/Ye2O3kS4/iXHuHpbPb5lSvx3au2Rgc++LuvjYTbBIOpqcWzW1leS2ybH+P5+35pt03gJKFQmAJhsmSxqZGK7e0ImTKVgaLZr5zHA89jvmiH2YbrFYBIgF5IIBZ9NmWX7rSecaruW5pLN9yHmg/5sWnP/TCLXcfKYyBYdOFGCNsgUBgRd4ZVjIISugZgcnHvMoHiL6eT7MMSihGdt4GEIxQHkHKUUslAjSaPpoeQAbEDiLoy5ff9urP1pwb2Kfcb/cw6VmW5WQy2djYSEmkxDP98+dT1JRoHYnisbW1de7cOREpiqKu662trVTIS8v/cDhs23Y4HO7v75dlmWUZM3ddl5aGlNFKSdtE60hNpBsbG4n9urW1RUSLxYyNGodF129vIQsoCWEB7+EZcChy9B26GbIBabkzWezmhI0KEpAZzBYwFjFgNELfwxGkgygi43yD/Jgpik1/7mCnkMrp/h7IotjApIHAccyFbCcaDZE10TdF7HaGsZ9jVEJ6dB49Y9rDjrOy3GgnPdQJXDAx2Bkh5oGNUqRLloDW8RInmmoClMvHCiiEIygop1l9UDDYeAnT2XQ0MpnFcEh7F0J+Mf5RQEC9kBfuQT5FYipM4MzlUHYGouFp8q0ptXroE+bz+WQyudT5ROpOF6ay9GKxOPQJ4/F4Op1ubm52Xdf3/XA4TJAjRT5J+5MxJJJIYgGmultKTyU0klxKWoMmk0lRZqI9jM2rnYNZ+cQ+Zh0CwZXIBq4T7M0RGMVmUQd3YbbgorIVFgGNR2QUA8BiJnh0gr0eLQ8WHl4hBsd3jG9w4bGJ8OaFebk3BedAhoM5Fo1V2lAqgAyUKRUiOTRXsYvaNYp5RCOIhEjVxs7Jvsf58+cJQkuw7Yk8uFfudDnIdR0vPRV+NcYoJARAoxJxmlyvqwmltCwaCEhgXKbT6WQ0ADGrxm6hwxzRp91PVAgMVfKg5JE1KoigQkQ2c8N63mQZjKdLZfycc5PJJC3nAGazGRGlLtCnPF/XdWqRO6Rv5Hl+/Pjxvb29RAocDAZ1XZ86dWoymSQbSC5CVauqSjW74XCY4sayLOfzecpiXbhwYWdnR1Xruk5168SrTazb4SDznYh1zm0ZIh9930aXDfYO4mjnBEk9axZVVmWl62PvQ0/RUgzac99ZIgdLtoiU2bqmeRioZiPLMey5PM+Es6pgzojgo4kaYzA9EecmqFrECIKxRBShbJxFJhokq6Y+GN/ned4FEwNgaHNrJHVg5QjBxe0Djwa0zxK54vl8hNVQ1eV8OIBiTv6H/1oxzPacRYzLmRvMIEq9bZY0UyiMCkF0qJoJzbMiWYqdHsSiyDJ2MS4br22CzmnUK0EZQrAGHJwG42zxlUf8v/rotBZmtU+J6g4ODq655poY497eXsoppUrChQsXnvJ8AsRJm7MsS1G+iGxsbCRTSWcSFu+6Ls/zZBhVVc3n8/TMyWSSrOvRRx/13icT2traSsSQdG26PNnMsBzFRe87DQpizaxo8BytqsnHZRcXbT8jgCSPQZUkdzZ4MchGg5HlQawrZ4d20E+bmS0oSO1MIO3Qx9iJhsxY0+tUTJpRST04EGCk8zNjelAHS5FUVAxLwQHkY2467VU9O9Sxa2Mt7A0FEmWxikJhIivUslQk2WrNe47ag4AjSJQIagg2tQ5m7L/vTjccdFlJIE08PFqGRwxa7kWtRoQAyYk0SJ9lYKZ6Ebe3xn3XA4YIykKAWw04ThP2maCAtZBo2pBFs/WFr/p/+7FZF5XZPGXUNxwOU6khjbpIM2ZS08JTnk8lAlVN/mEV/tFisRgOh4cxmIgkSJD426lLzjl3mFRNsVOaTpAASfIJInLInE18wbqugw+5yYtiwNb0vlHfQShzRQCC+iA+L7I8y2NPzMZa+L5zJodS6H2MnGcbXfR9PHAlVMX3YVBkvutKW7DJXFb50Iv1Mfaq7LICZCKptUQcoUGhxE6BEKKBOogX36nCsCFiwzAmLzObabuIGTOpE7JKaWAZsWSrCrw8V+2BIsgrCZCRZiS5EWPRWfJs6//ie29TO1cKmYGJyN2w2W9dwcoRJGmCMQAiJQrGpGn5cJaD9MSqrEqBCVZhxFpxNmZWyEIcQSPAiNZ4d3yO6/7Z//XHX/5aqsk9NcUysbgTt+IodeJS51OJepUy1sRTSoZxtBqdBiglm0kXpktScSNZRbr8sDp+yABPkCPdMBkeMQs0qKhGwzBkmG0EKRHSnYU0KDGDRDUypcF9ICKwRvQwPRNImMQ6doggdhEmEIKk+jMbskxWBAl+QcBgJkvkoMRKhtgkwhcZJmuUCUYUpEYiNJJlqzCSGIAUCcIQUoDjsk3+uWoPosvFwEEzErdsgED70MO448U72zvFcCht3fkWHMJgZ8v7WkmhAtLl56YCEkr15TRIQxXL5yxhBoSQNhYF0hAzLjDv4XljHnf+6Mvxl/7x41mJtjVg98zOgi+r7Mu+Q6SpJMtfiC5yGPUprqLUe0CkhpebAzGQtmQlJQWlm1wcSU8XXyP5XaI0lnX5Rz7yommcNJEa4LB9V9J2HbR0C88qY8C3Nt9byCh4OaF4SQCOzTw8/o0Lr3jZHTGiqGxeSBf9YtFkbsnJvpyjEjqDaCCsamLg2LN6aEfkeeh5a9KfUPv8v/NznzxYoGkhPD7kcaxlLX/Z9Ye0o4yQgCTxhFkcizHqt4bdhfOzO1+K//ltL7vp+li4g9w2BQn5SJc9cDgYbU0UJgsihREWURUTo6v7bLRz83+6f/+ev//Z+78CU0JpazKPWU7r/RTXcpXsAWnDAVVuU02AxLLkpFxaqqd7p49h/zz+xhvy7/nuW86cHhzbqozS5SfkIrEnFaMWQgiqkVQlZFHyP/7SE5/43T/+Vx8Mg010ijYWakZtLxnL5YxjWstavv32ALBqLhTADahTFoAo5lDXLdozJ4898dg3NioUDoaQBqzGeCXxjEJXEzsSdFCFCkTQdcgrtD2ErJjBdBHUZJub42ZxQGv/sJarZQ+QHCSgRrkTjoCm3GtmynbRnNjZmVzY9U3cHFrLZl53VOLyKcEssJHocIAxXzSSalA89kR78uSZ6aJv2r7aGNX1NEooM7e2h7VcNXugNN+FolJQjkIBy63koAGINCjHXe0HxWh6MBuOR01shCOUlsynpz2ychYzBhQtyAt7IgUYZBdN3Ng4vru7PxiOI4Kx2naLwSAPfU+6/h7XcjXsgZZzjFlT3zmlSUtRUk8tBAArQ+2RbSd1Cb4v5wgYMSCR1f5RCcGn7RdXuxOllkUFAkOeksy3lrV8a3KF/CUS0ggikoIBUQcClJkDNI1vwHL3N0pjLdPkEgAMlW96FBIxyy3qlrksMGhJgAIiYUkgS2Nk6TCKW8taroI9QJQCIWFeuxxMD4EqwLwaRiIcgSDsWYWVVzuRyjc9MkQogHjZMUTLt0cAKADxsHt9tY/guvSwlqtnD0oAogLguNrsMBUsoWBSB7UKYmFhQP2Tt7DnyzguH2gyCWXGcjxmqmqn1GqaBXh0y8W1rOWq+AdEorQlCkhAfWI0ASB1UECz1GnOy/J+iBe3JL0s/wMVKK/gx2FzXLqJQu0KabBSajxdB0truVr+AUjdzEwmqSYBgCekbUoY1JOSglc7QLAitUFcpqT92A/huxxuJbHkf8PoKipbW8Jarrp/4EhWYBQl4EjA8MRQ6ggK6sEGGgmsJKCOAKi7MsWlQ0sQXjqHZIssicqqaauuw6fHNV9jLVctXlqGMWk3hnQHtYACPcBp2zgoH9mZ+EqVlVe7JMqRja5p9acVhl62Iq0tYS1Xzx5I2QgMAPgVtE3xjFHKL6psmiSp7luKahIFnHHUmAhQ1iPaT4hHn7+WtVwd/7BassPR8GYVxvz5lf4/R56cPqK19q/lL94eiNYp/LWsZWUPh42Ra1nLWuzTbP20lrU85+whTWNfy1rWAsCePHly/SmsZS1J6HC40FrWspZ1fmkta7koazC9lrWs7WEta3kq+f8BZ9qiE5NvHRYAAAAASUVORK5CYII=";

/* ─── BRAND COLORS ──────────────────────────────────────────────────── */
const BRAND_COLORS = {
  HONDA:"#cc0000", YAMAHA:"#0050a0", KAWASAKI:"#00a050", SUZUKI:"#0040a0",
  BMW:"#1c69d4", KTM:"#ff6600", DUCATI:"#cc0000", TRIUMPH:"#0050a0",
  APRILIA:"#cc0000", "HARLEY-DAVIDSON":"#ff6b00", "HARLEY DAVIDSON":"#ff6b00",
  HUSQVARNA:"#0050c0", "MV AGUSTA":"#cc0000", INDIAN:"#cc3300",
  PIAGGIO:"#0050a0", PEUGEOT:"#002d72", DAFRA:"#e60000", HAOJUE:"#cc0000",
  "ROYAL ENFIELD":"#6b4c2a",
};

/* ─── DEFAULT DATA ──────────────────────────────────────────────────── */
const DEFAULT_DATA = {
  batteries: [
  {
    "id": "b1",
    "code": "MB10U",
    "voltage": 12,
    "ah": 14.5,
    "cca": 175,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MB10U",
    "image": "",
    "weight": "4,3 kg",
    "dims": "135 x 90 x 146 mm",
    "spacer": "Fundo 1 = 9 mm",
    "terminals": 4,
    "replaces": "12N103A; 12N103A1; 12N103A2; 12N103B; YB10AA2; YB10LA2; YB10LB; YB10LB2; 12N113A; 12N113A1; 12N113B"
  },
  {
    "id": "b2",
    "code": "MB12U",
    "voltage": 12,
    "ah": 14,
    "cca": 170,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MB12U",
    "image": "",
    "weight": "4,4 kg",
    "dims": "134 x 80 x 161 mm",
    "spacer": "Fundo 1 = 14 mm",
    "terminals": 4,
    "replaces": "YB12AA; YB12AAS; YB12AAWS; YB12ALA; YB12ALA2; YB12AB; YB12CA; 12N124A; 12N12A4A1"
  },
  {
    "id": "b3",
    "code": "MB51814",
    "voltage": 12,
    "ah": 20,
    "cca": 220,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MB51814",
    "image": "",
    "weight": "6,75 kg",
    "dims": "186 x 82 x 171 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "51814; 51913; YT19BL-BS"
  },
  {
    "id": "b4",
    "code": "MB7BB",
    "voltage": 12,
    "ah": 9,
    "cca": 140,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MB7BB",
    "image": "",
    "weight": "3,0 kg",
    "dims": "150 x 60 x 130 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "YB7B-B"
  },
  {
    "id": "b5",
    "code": "MB7U",
    "voltage": 12,
    "ah": 7,
    "cca": 100,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MB7U",
    "image": "",
    "weight": "2,4 kg",
    "dims": "151 x 64 x 94 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YT7BBS; YT7B4"
  },
  {
    "id": "b8",
    "code": "MBT12B4",
    "voltage": 12,
    "ah": 11,
    "cca": 165,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBT12B4",
    "image": "",
    "weight": "3,52 kg",
    "dims": "150 x 70 x 130 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YT12BBS; YT12B4"
  },
  {
    "id": "b18",
    "code": "MBTZ14S",
    "voltage": 12,
    "ah": 11.5,
    "cca": 190,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTZ14S",
    "image": "",
    "weight": "3,5 kg",
    "dims": "151 x 87 x 110 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "YTX12S; YTX14S"
  },
  {
    "id": "b12",
    "code": "MBTX14AU",
    "voltage": 12,
    "ah": 16.5,
    "cca": 250,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTX14AU",
    "image": "",
    "weight": "5,0 kg",
    "dims": "135 x 90 x 168 mm",
    "spacer": "Fundo 1 = 8 mm",
    "terminals": 4,
    "replaces": "YTX14AH; YTX14AHBS; YTX14AHLBS; YB14A1; YB14A2; YB14AA; YB14AA1; YB14AA2; YB14B1; YB14B2; YB14LA1; YB14LA2; YB14LB1; YB14LB2; YB14LA2S; SYB14LA2; SYB14LB2; 12N143A; 12N143B"
  },
  {
    "id": "b13",
    "code": "MBTX16U",
    "voltage": 12,
    "ah": 19,
    "cca": 245,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTX16U",
    "image": "",
    "weight": "5,6 kg",
    "dims": "151 x 87 x 161 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "YTX16BS; YTX16BS1; YTX20A-BS; YTX20CHBS"
  },
  {
    "id": "b17",
    "code": "MBTZ10S",
    "voltage": 12,
    "ah": 8.6,
    "cca": 165,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTZ10S",
    "image": "",
    "weight": "2,9 kg",
    "dims": "151 x 87 x 95 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "YTZ10S"
  },
  {
    "id": "b19",
    "code": "MBTZ7S",
    "voltage": 12,
    "ah": 6.5,
    "cca": 100,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTZ7S",
    "image": "",
    "weight": "2,1 kg",
    "dims": "114 x 70 x 107 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YTX5L-BS; YTZ6S; YTZ7S"
  },
  {
    "id": "b16",
    "code": "MBTX9U",
    "voltage": 12,
    "ah": 10.5,
    "cca": 160,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTX9U",
    "image": "",
    "weight": "3,4 kg",
    "dims": "151 x 87 x 105 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "YTX9BS; YT12ABS"
  },
  {
    "id": "b9",
    "code": "MBT9B4",
    "voltage": 12,
    "ah": 9,
    "cca": 140,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBT9B4",
    "image": "",
    "weight": "2,82 kg",
    "dims": "150 x 70 x 105 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YT9BBS; CT9B4"
  },
  {
    "id": "b25",
    "code": "MTZ5BR",
    "voltage": 12,
    "ah": 4.2,
    "cca": 70,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTZ5BR",
    "image": "",
    "weight": "1,6 kg",
    "dims": "113 x 70 x 85 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YB4L-A; YB4L-B; YTX4L-BS"
  },
  {
    "id": "b21",
    "code": "MTX5L",
    "voltage": 12,
    "ah": 5,
    "cca": 70,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTX5L",
    "image": "",
    "weight": "1,6 kg",
    "dims": "113 x 70 x 106 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YTZ7S; YTX5L-BS"
  },
  {
    "id": "b20",
    "code": "MTX5AL",
    "voltage": 12,
    "ah": 5,
    "cca": 85,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTX5AL",
    "image": "",
    "weight": "1,95 kg",
    "dims": "120 x 59 x 131 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "12N5-3B; YB5AL-B"
  },
  {
    "id": "b26",
    "code": "MTZ6S",
    "voltage": 12,
    "ah": 6,
    "cca": 85,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTZ6S",
    "image": "",
    "weight": "1,97 kg",
    "dims": "113 x 70 x 106 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YTZ7S; YTX5L-BS; YTZ6V"
  },
  {
    "id": "b23",
    "code": "MTX7L",
    "voltage": 12,
    "ah": 7,
    "cca": 105,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTX7L",
    "image": "",
    "weight": "2,5 kg",
    "dims": "113 x 70 x 133 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YTX7L-BS"
  },
  {
    "id": "b22",
    "code": "MTX7A",
    "voltage": 12,
    "ah": 7,
    "cca": 110,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTX7A",
    "image": "",
    "weight": "2,5 kg",
    "dims": "151 x 88 x 95 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YTX7A-BS"
  },
  {
    "id": "b24",
    "code": "MTX9A",
    "voltage": 12,
    "ah": 9,
    "cca": 140,
    "type": "GEL",
    "description": "BATERIA MOTOBATT GEL MTX9A",
    "image": "",
    "weight": "3,05 kg",
    "dims": "151 x 88 x 107 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": "YTX9-BS"
  },
  {
    "id": "b45",
    "code": "MPLXKTM16-P",
    "voltage": 12,
    "ah": 2.2,
    "cca": 165,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MPLXKTM16-P",
    "image": "",
    "weight": "500 g",
    "dims": "86 x 46 x 85 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": ""
  },
  {
    "id": "b43",
    "code": "MPLXHK-P",
    "voltage": 12,
    "ah": 2.2,
    "cca": 165,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MPLXHK-P",
    "image": "",
    "weight": "430 g",
    "dims": "105 x 47 x 85 mm",
    "spacer": "NA",
    "terminals": 2,
    "replaces": ""
  },
  {
    "id": "b38",
    "code": "MLTZ14S-HP",
    "voltage": 12,
    "ah": 8,
    "cca": 560,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MLTZ14S-HP",
    "image": "",
    "weight": "",
    "dims": "151 x 87 x 110 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "MBTZ14S; MBTX12U-HD; YTZ12S; YTZ14S; YB12BB2; YTX12BS; YTX12; YTX15; YTX15L; YTX15L-BS"
  },
  {
    "id": "b39",
    "code": "MLX20UHD-HP",
    "voltage": 12,
    "ah": 18,
    "cca": 800,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MLX20UHD-HP",
    "image": "",
    "weight": "",
    "dims": "166 x 126 x 175 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "MBTX20U-HD; YTX20L; YTX20BS; YTX20HBS; YTX20LBS; YTX20HLBS; GYZ20L; GYZ20HL; GYZ20H; YB16A; YB16A2; YB16B; YB16B2; SYB16LB; GT16-BS; CTX19L-BS; CTX19-BS"
  },
  {
    "id": "b40",
    "code": "MLX30UHD-HP",
    "voltage": 12,
    "ah": 8,
    "cca": 720,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MLX30UHD-HP",
    "image": "",
    "weight": "",
    "dims": "175 x 87 x 155 mm",
    "spacer": "NA",
    "terminals": 4,
    "replaces": "MBTX30U-HD; Y60N24ALB; Y60N24LA; Y60N24LA2; 12N243; 12N243A; GYZ32HL; 53030; YIX30L; YB30LB; YB30CLB; Y60N24A"
  },
  {
    "id": "b6",
    "code": "MBEV14G",
    "voltage": 12,
    "ah": 14,
    "cca": 0,
    "type": "AGM",
    "description": "BATERIA MOTOBATT MBEV14G",
    "image": ""
  },
  {
    "id": "b7",
    "code": "MBEV25G",
    "voltage": 12,
    "ah": 25,
    "cca": 0,
    "type": "AGM",
    "description": "BATERIA MOTOBATT MBEV25G",
    "image": ""
  },
  {
    "id": "b11",
    "code": "MBTX12U-HD",
    "voltage": 12,
    "ah": 14,
    "cca": 210,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTX12U-HD",
    "image": "",
    "weight": "4,4 kg",
    "dims": "151 x 87 x 130 mm",
    "spacer": "Fundo 1 = 5 mm + Fundo 2 = 10 mm",
    "terminals": 4,
    "replaces": "YB12BB2; YTX12BS; YTX14BS; YTX14HBS; YTX14LBS; KMX14BS; YTX15L-BS"
  },
  {
    "id": "b14",
    "code": "MBTX20U-HD",
    "voltage": 12,
    "ah": 21,
    "cca": 320,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTX20U-HD",
    "image": "",
    "weight": "6,6 kg",
    "dims": "175 x 100 x 155 mm",
    "spacer": "Fundo 1 = 20 mm; Lateral 1 = 13 mm",
    "terminals": 4,
    "replaces": "12N163A; 12N163B; 12N164A; 12N164B; YTX20BS; YTX20HBS; YTX20LBS; YTX20HLBBS; YTX20HLBSPW; YB16A; YB16A2; YB16B; YB16B2; YB16HLACX; SYB16LB; YB16LA; YB16LA2; YB16LB; YB16LB2; YB16CB; YB16CLB; YB16BCX; GT16L-BS; GT16-BS; CTX19L-BS; CTX19-BS; GYZ20L; GYZ20HL"
  },
  {
    "id": "b15",
    "code": "MBTX30U-HD",
    "voltage": 12,
    "ah": 33,
    "cca": 450,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MBTX30U-HD",
    "image": "",
    "weight": "9,70 kg",
    "dims": "166 x 126 x 175 mm",
    "spacer": "Fundo = 17 mm",
    "terminals": 4,
    "replaces": "Y60N24A; Y60N24ALB; Y60N24LA; Y60N24LA2; 12N243; 12N243A; 12N244; 12N244A; YIX30L; YB30LB; YB30CLB; Y60N30LA; Y60N30LB; 53030"
  },
  {
    "id": "b27",
    "code": "MB-MINI",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "AGM",
    "description": "TESTADOR DE BATERIA MB-MINI PRO",
    "image": ""
  },
  {
    "id": "b28",
    "code": "MBT",
    "voltage": 12,
    "ah": 6.5,
    "cca": 100,
    "type": "AGM",
    "description": "TESTADOR DE BATERIA COM SIMULADOR DE PARTIDA MBT",
    "image": ""
  },
  {
    "id": "b29",
    "code": "MB3000B",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "AGM",
    "description": "MINI POWER BANK PORTATIL",
    "image": ""
  },
  {
    "id": "b30",
    "code": "MBC12B-EU",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "AGM",
    "description": "CARREGADOR DE BATERIAS CHUMBO ACIDO 12 CANAIS 1.0A",
    "image": ""
  },
  {
    "id": "b31",
    "code": "MBJ10000",
    "voltage": 5,
    "ah": 1.5,
    "cca": 0,
    "type": "AGM",
    "description": "JUMP STARTER MOTOBATT MBJ10000",
    "image": ""
  },
  {
    "id": "b32",
    "code": "MBJ7500B",
    "voltage": 12,
    "ah": 1.5,
    "cca": 0,
    "type": "AGM",
    "description": "JUMP STARTER MOTOBATT MBJ7500B",
    "image": ""
  },
  {
    "id": "b33",
    "code": "PDC2X2A",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "CHARGER",
    "description": "CARREGADOR DE BATERIAS CHUMBO ACIDO 2 CANAIS 2.0A",
    "image": ""
  },
  {
    "id": "b34",
    "code": "PDC4X2A",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "CHARGER",
    "description": "CARREGADOR DE BATERIAS CHUMBO ACIDO 4 CANAIS 2.0A",
    "image": ""
  },
  {
    "id": "b35",
    "code": "PDCFB",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "LITHIUM",
    "description": "CARREGADOR MOTOBATT DE BATERIA LITHIUM FAT BOY PDCFB",
    "image": ""
  },
  {
    "id": "b36",
    "code": "PDCT1",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "LITHIUM",
    "description": "CARREGADOR DE BATERIA TECH CHUMBO LITHIUM 16/12V 1.0 AMP",
    "image": ""
  },
  {
    "id": "b37",
    "code": "PDCWB",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "CHARGER",
    "description": "CARREGADOR DE BATERIA WATER BOY A PROVA D AGUA",
    "image": ""
  },
  {
    "id": "b41",
    "code": "MLX4L-HPL",
    "voltage": 12,
    "ah": 4,
    "cca": 320,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MLX4L-HPL",
    "image": ""
  },
  {
    "id": "b42",
    "code": "MPLXHKP",
    "voltage": 12,
    "ah": 2.2,
    "cca": 165,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MPLXHKP",
    "image": ""
  },
  {
    "id": "b44",
    "code": "MPLXKTM16P",
    "voltage": 12,
    "ah": 2.2,
    "cca": 165,
    "type": "LITHIUM",
    "description": "BATERIA MOTOBATT LITHIUM MPLXKTM16P",
    "image": ""
  },
  {
    "id": "b46",
    "code": "MF5L",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MF5L",
    "image": ""
  },
  {
    "id": "b47",
    "code": "MF7L",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MF7L",
    "image": ""
  },
  {
    "id": "b48",
    "code": "MFZ6S",
    "voltage": 0,
    "ah": 0,
    "cca": 0,
    "type": "AGM",
    "description": "BATERIA MOTOBATT AGM MFZ6S",
    "image": ""
  }
],
  compatibility: [
  {
    "id": "c0",
    "brand": "APRILIA",
    "model": "LEONARDO 150",
    "year": "1998",
    "batteryId": "b2"
  },
  {
    "id": "c1",
    "brand": "APRILIA",
    "model": "LEONARDO 150",
    "year": "1999",
    "batteryId": "b2"
  },
  {
    "id": "c2",
    "brand": "APRILIA",
    "model": "PEGASO 650",
    "year": "1998",
    "batteryId": "b12"
  },
  {
    "id": "c3",
    "brand": "APRILIA",
    "model": "PEGASO 650",
    "year": "1999",
    "batteryId": "b12"
  },
  {
    "id": "c4",
    "brand": "APRILIA",
    "model": "RSV MILLE R",
    "year": "2000",
    "batteryId": "b11"
  },
  {
    "id": "c5",
    "brand": "APRILIA",
    "model": "SCARABEO 500",
    "year": "2006",
    "batteryId": "b12"
  },
  {
    "id": "c6",
    "brand": "APRILIA",
    "model": "SCARABEO 500",
    "year": "2007",
    "batteryId": "b12"
  },
  {
    "id": "c7",
    "brand": "APRILIA",
    "model": "SCARABEO200",
    "year": "2008",
    "batteryId": "b2"
  },
  {
    "id": "c8",
    "brand": "APRILIA",
    "model": "COFAVE/PEGASO 650",
    "year": "2000",
    "batteryId": "b12"
  },
  {
    "id": "c9",
    "brand": "APRILIA",
    "model": "COFAVE/PEGASO 650",
    "year": "2001",
    "batteryId": "b2"
  },
  {
    "id": "c10",
    "brand": "APRILIA",
    "model": "COFAVE/PEGASO 650",
    "year": "2002",
    "batteryId": "b2"
  },
  {
    "id": "c11",
    "brand": "BMW",
    "model": "F650 F",
    "year": "1998",
    "batteryId": "b2"
  },
  {
    "id": "c12",
    "brand": "BMW",
    "model": "R1100 GS",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c13",
    "brand": "BMW",
    "model": "R1100 R",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c14",
    "brand": "BMW",
    "model": "R1100 R",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c15",
    "brand": "BMW",
    "model": "R1100 R",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c16",
    "brand": "BMW",
    "model": "R1100 RT",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c17",
    "brand": "BMW",
    "model": "R1100 RT",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c18",
    "brand": "BMW",
    "model": "R1100 RT",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c19",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c20",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c21",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c22",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c23",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c24",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c25",
    "brand": "BMW",
    "model": "K1200 RS",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c26",
    "brand": "BMW",
    "model": "R1200 C",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c27",
    "brand": "BMW",
    "model": "R1200 C",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c28",
    "brand": "BMW",
    "model": "R1200 C",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c29",
    "brand": "BMW",
    "model": "R1200 C",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c30",
    "brand": "BMW",
    "model": "R1200 C",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c31",
    "brand": "BMW",
    "model": "R1200 C",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c32",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c33",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c34",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c35",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c36",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c37",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c38",
    "brand": "BMW",
    "model": "R1100 S",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c39",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c40",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c41",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c42",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c43",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c44",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c45",
    "brand": "BMW",
    "model": "K1200 LT",
    "year": "1998",
    "batteryId": "b3"
  },
  {
    "id": "c46",
    "brand": "BMW",
    "model": "R1150 GS",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c47",
    "brand": "BMW",
    "model": "R1150 GS",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c48",
    "brand": "BMW",
    "model": "R1150 GS",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c49",
    "brand": "BMW",
    "model": "R1150 GS",
    "year": "2000",
    "batteryId": "b3"
  },
  {
    "id": "c50",
    "brand": "BMW",
    "model": "R1150 GS",
    "year": "1999",
    "batteryId": "b3"
  },
  {
    "id": "c51",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2003",
    "batteryId": "b2"
  },
  {
    "id": "c52",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2002",
    "batteryId": "b2"
  },
  {
    "id": "c53",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2001",
    "batteryId": "b2"
  },
  {
    "id": "c54",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2000",
    "batteryId": "b2"
  },
  {
    "id": "c55",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2010",
    "batteryId": "b2"
  },
  {
    "id": "c56",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2009",
    "batteryId": "b2"
  },
  {
    "id": "c57",
    "brand": "BMW",
    "model": "F650 GS",
    "year": "2008",
    "batteryId": "b2"
  },
  {
    "id": "c58",
    "brand": "BMW",
    "model": "R1150 R",
    "year": "2005",
    "batteryId": "b3"
  },
  {
    "id": "c59",
    "brand": "BMW",
    "model": "R1150 R",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c60",
    "brand": "BMW",
    "model": "R1150 R",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c61",
    "brand": "BMW",
    "model": "R1150 R",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c62",
    "brand": "BMW",
    "model": "R1150 R",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c63",
    "brand": "BMW",
    "model": "F650 GS DAKAR",
    "year": "2003",
    "batteryId": "b2"
  },
  {
    "id": "c64",
    "brand": "BMW",
    "model": "F650 GS DAKAR",
    "year": "2002",
    "batteryId": "b2"
  },
  {
    "id": "c65",
    "brand": "BMW",
    "model": "F650 GS DAKAR",
    "year": "2001",
    "batteryId": "b2"
  },
  {
    "id": "c66",
    "brand": "BMW",
    "model": "R1150 RT",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c67",
    "brand": "BMW",
    "model": "R1150 RT",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c68",
    "brand": "BMW",
    "model": "R1150 RT",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c69",
    "brand": "BMW",
    "model": "R1150 RT",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c70",
    "brand": "BMW",
    "model": "R1150 RS",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c71",
    "brand": "BMW",
    "model": "R1150 RS",
    "year": "2001",
    "batteryId": "b3"
  },
  {
    "id": "c72",
    "brand": "BMW",
    "model": "F650 CS",
    "year": "2002",
    "batteryId": "b2"
  },
  {
    "id": "c73",
    "brand": "BMW",
    "model": "F650 CS",
    "year": "2001",
    "batteryId": "b2"
  },
  {
    "id": "c74",
    "brand": "BMW",
    "model": "R1150 GS ADVENTURE",
    "year": "2005",
    "batteryId": "b3"
  },
  {
    "id": "c75",
    "brand": "BMW",
    "model": "R1150 GS ADVENTURE",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c76",
    "brand": "BMW",
    "model": "R1150 GS ADVENTURE",
    "year": "2003",
    "batteryId": "b3"
  },
  {
    "id": "c77",
    "brand": "BMW",
    "model": "R1150 GS ADVENTURE",
    "year": "2002",
    "batteryId": "b3"
  },
  {
    "id": "c78",
    "brand": "BMW",
    "model": "G650 X CHALLENGE",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c79",
    "brand": "BMW",
    "model": "G650 X CHALLENGE",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c80",
    "brand": "BMW",
    "model": "G650 X MOTO",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c81",
    "brand": "BMW",
    "model": "G650 X COUNTRY",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c82",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c83",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c84",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c85",
    "brand": "BMW",
    "model": "R1200 R",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c86",
    "brand": "BMW",
    "model": "R1200 R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c87",
    "brand": "BMW",
    "model": "R1200 R",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c88",
    "brand": "BMW",
    "model": "R1200 R",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c89",
    "brand": "BMW",
    "model": "G450 X",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c90",
    "brand": "BMW",
    "model": "G450 X",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c91",
    "brand": "BMW",
    "model": "G450 X",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c92",
    "brand": "BMW",
    "model": "K 1300 S",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c93",
    "brand": "BMW",
    "model": "K 1300 S",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c94",
    "brand": "BMW",
    "model": "K 1300 S",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c95",
    "brand": "BMW",
    "model": "K 1300 S",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c96",
    "brand": "BMW",
    "model": "K 1300 S",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c97",
    "brand": "BMW",
    "model": "K 1300 R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c98",
    "brand": "BMW",
    "model": "K 1300 R",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c99",
    "brand": "BMW",
    "model": "K 1300 R",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c100",
    "brand": "BMW",
    "model": "K 1300 R",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c101",
    "brand": "BMW",
    "model": "K 1300 R",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c102",
    "brand": "BMW",
    "model": "K 1300 GT",
    "year": "2010",
    "batteryId": "b3"
  },
  {
    "id": "c103",
    "brand": "BMW",
    "model": "K 1300 GT",
    "year": "2009",
    "batteryId": "b3"
  },
  {
    "id": "c104",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c105",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c106",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c107",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c108",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c109",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c110",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c111",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c112",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c113",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c114",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c115",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c116",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c117",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c118",
    "brand": "BMW",
    "model": "F800 GS",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c119",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c120",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c121",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c122",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c123",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c124",
    "brand": "BMW",
    "model": "F800 R",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c125",
    "brand": "BMW",
    "model": "K 1600 GT",
    "year": "2014",
    "batteryId": "b3"
  },
  {
    "id": "c126",
    "brand": "BMW",
    "model": "K 1600 GT",
    "year": "2013",
    "batteryId": "b3"
  },
  {
    "id": "c127",
    "brand": "BMW",
    "model": "K 1600 GT",
    "year": "2012",
    "batteryId": "b3"
  },
  {
    "id": "c128",
    "brand": "BMW",
    "model": "K 1600 GT",
    "year": "2011",
    "batteryId": "b3"
  },
  {
    "id": "c129",
    "brand": "BMW",
    "model": "K 1600 GTL",
    "year": "2016",
    "batteryId": "b3"
  },
  {
    "id": "c130",
    "brand": "BMW",
    "model": "K 1600 GTL",
    "year": "2015",
    "batteryId": "b3"
  },
  {
    "id": "c131",
    "brand": "BMW",
    "model": "K 1600 GTL",
    "year": "2014",
    "batteryId": "b3"
  },
  {
    "id": "c132",
    "brand": "BMW",
    "model": "K 1600 GTL",
    "year": "2013",
    "batteryId": "b3"
  },
  {
    "id": "c133",
    "brand": "BMW",
    "model": "K 1600 GTL",
    "year": "2012",
    "batteryId": "b3"
  },
  {
    "id": "c134",
    "brand": "BMW",
    "model": "G 650GS SERTAO",
    "year": "2012",
    "batteryId": "b2"
  },
  {
    "id": "c135",
    "brand": "BMW",
    "model": "G 650GS SERTAO",
    "year": "2013",
    "batteryId": "b2"
  },
  {
    "id": "c136",
    "brand": "BMW",
    "model": "F 800 GS ADVENTURE",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c137",
    "brand": "BMW",
    "model": "F 800 GS ADVENTURE",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c138",
    "brand": "BMW",
    "model": "F 800 GS ADVENTURE",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c139",
    "brand": "BMW",
    "model": "F 800 GS ADVENTURE",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c140",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c141",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c142",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c143",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c144",
    "brand": "BMW",
    "model": "K1600 GTL EXCLUSIV",
    "year": "2016",
    "batteryId": "b3"
  },
  {
    "id": "c145",
    "brand": "BMW",
    "model": "K1600 GTL EXCLUSIV",
    "year": "2015",
    "batteryId": "b3"
  },
  {
    "id": "c146",
    "brand": "BMW",
    "model": "C600 SPORT",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c147",
    "brand": "BMW",
    "model": "C600 SPORT",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c148",
    "brand": "BMW",
    "model": "C600 SPORT",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c149",
    "brand": "BMW",
    "model": "C650 GT",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c150",
    "brand": "BMW",
    "model": "S1000 XR",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c151",
    "brand": "BMW",
    "model": "S1000 XR",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c152",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c153",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c154",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c155",
    "brand": "BMW",
    "model": "S1000R",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c156",
    "brand": "BMW",
    "model": "S1000R",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c157",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c158",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c159",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c160",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c161",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c162",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c163",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c164",
    "brand": "BMW",
    "model": "G650 GS",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c165",
    "brand": "DUCATI",
    "model": "749",
    "year": "2004",
    "batteryId": "b8"
  },
  {
    "id": "c166",
    "brand": "DUCATI",
    "model": "749",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c167",
    "brand": "DUCATI",
    "model": "749",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c168",
    "brand": "DUCATI",
    "model": "999 R",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c169",
    "brand": "DUCATI",
    "model": "MULTISTRADA 620",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c170",
    "brand": "DUCATI",
    "model": "MULTISTRADA 620",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c171",
    "brand": "DUCATI",
    "model": "848",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c172",
    "brand": "DUCATI",
    "model": "848",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c173",
    "brand": "DUCATI",
    "model": "848",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c174",
    "brand": "DUCATI",
    "model": "D16RR",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c175",
    "brand": "DUCATI",
    "model": "HYPERMOTARD 796",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c176",
    "brand": "DUCATI",
    "model": "MTS 1200S TOUR",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c177",
    "brand": "DUCATI",
    "model": "MTS 1200",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c178",
    "brand": "DUCATI",
    "model": "MTS 1200",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c179",
    "brand": "DUCATI",
    "model": "MULTISTRADA1200",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c180",
    "brand": "DUCATI",
    "model": "DIAVEL",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c181",
    "brand": "DUCATI",
    "model": "1199 PANIGALE",
    "year": "2012",
    "batteryId": "b5"
  },
  {
    "id": "c182",
    "brand": "DUCATI",
    "model": "1199 PANIGALE",
    "year": "2013",
    "batteryId": "b5"
  },
  {
    "id": "c183",
    "brand": "DUCATI",
    "model": "1199 PANIGALE S",
    "year": "2012",
    "batteryId": "b5"
  },
  {
    "id": "c184",
    "brand": "DUCATI",
    "model": "ST FIGHTER 848",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c185",
    "brand": "DUCATI",
    "model": "1199 PANIG S T",
    "year": "2012",
    "batteryId": "b5"
  },
  {
    "id": "c186",
    "brand": "DUCATI",
    "model": "1199 PANIG S A",
    "year": "2013",
    "batteryId": "b5"
  },
  {
    "id": "c187",
    "brand": "DUCATI",
    "model": "MTS 1200 S PP",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c188",
    "brand": "DUCATI",
    "model": "MTS 1200",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c189",
    "brand": "DUCATI",
    "model": "MTS 1200",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c190",
    "brand": "DUCATI",
    "model": "MTS 1200",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c191",
    "brand": "DUCATI",
    "model": "MTS 1200",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c192",
    "brand": "DUCATI",
    "model": "SBK 848 EVO",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c193",
    "brand": "DUCATI",
    "model": "PANIGALE R",
    "year": "2015",
    "batteryId": "b5"
  },
  {
    "id": "c194",
    "brand": "DUCATI",
    "model": "1299 PANIGALE S",
    "year": "2015",
    "batteryId": "b5"
  },
  {
    "id": "c195",
    "brand": "DUCATI",
    "model": "1299 PANIGALE S",
    "year": "2016",
    "batteryId": "b5"
  },
  {
    "id": "c196",
    "brand": "DUCATI",
    "model": "1299 PANIGALE S",
    "year": "2017",
    "batteryId": "b5"
  },
  {
    "id": "c197",
    "brand": "DUCATI",
    "model": "1299 PANIGALE",
    "year": "2015",
    "batteryId": "b5"
  },
  {
    "id": "c198",
    "brand": "DUCATI",
    "model": "1299 PANIGALE",
    "year": "2016",
    "batteryId": "b5"
  },
  {
    "id": "c199",
    "brand": "DUCATI",
    "model": "1299 PANIGALE",
    "year": "2017",
    "batteryId": "b5"
  },
  {
    "id": "c200",
    "brand": "DUCATI",
    "model": "959 PANIGALE",
    "year": "2016",
    "batteryId": "b5"
  },
  {
    "id": "c201",
    "brand": "DUCATI",
    "model": "959 PANIGALE",
    "year": "2017",
    "batteryId": "b5"
  },
  {
    "id": "c202",
    "brand": "DUCATI",
    "model": "MONSTER S4RS",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c203",
    "brand": "DUCATI",
    "model": "MONSTER S4RS",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c204",
    "brand": "DUCATI",
    "model": "MONSTER S2R1000",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c205",
    "brand": "DUCATI",
    "model": "MONSTER S2R1000",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c206",
    "brand": "DUCATI",
    "model": "MONSTER S2R1000",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c207",
    "brand": "DUCATI",
    "model": "MONSTER 695",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c208",
    "brand": "DUCATI",
    "model": "MONSTER 695",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c209",
    "brand": "DUCATI",
    "model": "1098",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c210",
    "brand": "DUCATI",
    "model": "1098",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c211",
    "brand": "DUCATI",
    "model": "HYPERMOTARD1100",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c212",
    "brand": "DUCATI",
    "model": "HYPERMOTARD1100",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c213",
    "brand": "DUCATI",
    "model": "HYPERMOTAR1100S",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c214",
    "brand": "DUCATI",
    "model": "MONSTER 696",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c215",
    "brand": "DUCATI",
    "model": "MONSTER 696",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c216",
    "brand": "DUCATI",
    "model": "MONSTER 696",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c217",
    "brand": "DUCATI",
    "model": "MONSTER 696",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c218",
    "brand": "DUCATI",
    "model": "1198 S",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c219",
    "brand": "DUCATI",
    "model": "1198 S",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c220",
    "brand": "DUCATI",
    "model": "1198 S",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c221",
    "brand": "DUCATI",
    "model": "HYM 1100 S",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c222",
    "brand": "DUCATI",
    "model": "HYM 1100 S",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c223",
    "brand": "DUCATI",
    "model": "1198",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c224",
    "brand": "DUCATI",
    "model": "1198",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c225",
    "brand": "DUCATI",
    "model": "1198",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c226",
    "brand": "DUCATI",
    "model": "MONSTER 1100",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c227",
    "brand": "DUCATI",
    "model": "MONSTER 1100",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c228",
    "brand": "DUCATI",
    "model": "DIAVEL",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c229",
    "brand": "DUCATI",
    "model": "DIAVEL",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c230",
    "brand": "DUCATI",
    "model": "DIAVEL",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c231",
    "brand": "DUCATI",
    "model": "DIAVEL CARBON",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c232",
    "brand": "DUCATI",
    "model": "SCRAMBLER UENDURO",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c233",
    "brand": "DUCATI",
    "model": "SCRAMBLER UENDURO",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c234",
    "brand": "DUCATI",
    "model": "MONSTER 1200 S",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c235",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTC SC",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c236",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTS SS",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c237",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTS SS",
    "year": "1999",
    "batteryId": "b14"
  },
  {
    "id": "c238",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDWG DWG",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c239",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD DSG",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c240",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD DSG",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c241",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHR EGRK",
    "year": "1998",
    "batteryId": "b15"
  },
  {
    "id": "c242",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHT EG",
    "year": "1998",
    "batteryId": "b15"
  },
  {
    "id": "c243",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF FB",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c244",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF FB",
    "year": "1999",
    "batteryId": "b14"
  },
  {
    "id": "c245",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC HSC",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c246",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC HSC",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c247",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH S883",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c248",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 1200S",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c249",
    "brand": "HARLEY-DAVIDSON",
    "model": "H DAVIDSON FLSTS HS",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c250",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "1998",
    "batteryId": "b15"
  },
  {
    "id": "c251",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "1999",
    "batteryId": "b15"
  },
  {
    "id": "c252",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2000",
    "batteryId": "b15"
  },
  {
    "id": "c253",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 1200",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c254",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTB",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c255",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTB",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c256",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD WG Z",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c257",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD WG Z",
    "year": "1999",
    "batteryId": "b14"
  },
  {
    "id": "c258",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI Z",
    "year": "1998",
    "batteryId": "b15"
  },
  {
    "id": "c259",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883",
    "year": "1999",
    "batteryId": "b14"
  },
  {
    "id": "c260",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c261",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c262",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883",
    "year": "2002",
    "batteryId": "b14"
  },
  {
    "id": "c263",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883",
    "year": "2003",
    "batteryId": "b14"
  },
  {
    "id": "c264",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883 C",
    "year": "1999",
    "batteryId": "b14"
  },
  {
    "id": "c265",
    "brand": "HARLEY-DAVIDSON",
    "model": "XLH 883 C",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c266",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCA",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c267",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCA",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c268",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCA",
    "year": "2004",
    "batteryId": "b14"
  },
  {
    "id": "c269",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCA",
    "year": "2003",
    "batteryId": "b14"
  },
  {
    "id": "c270",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCA",
    "year": "2002",
    "batteryId": "b14"
  },
  {
    "id": "c271",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c272",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c273",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c274",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883",
    "year": "2004",
    "batteryId": "b14"
  },
  {
    "id": "c275",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCSE",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c276",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCSE",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c277",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCR",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c278",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883R",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c279",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883R",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c280",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883R",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c281",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c282",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCAW",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c283",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCAW",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c284",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCAW",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c285",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCDX",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c286",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCDX",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c287",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCDX",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c288",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCDX",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c289",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCDX",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c290",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCD",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c291",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCX",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c292",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXST",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c293",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTSSE2",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c294",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c295",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c296",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCUSE3",
    "year": "2008",
    "batteryId": "b15"
  },
  {
    "id": "c297",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c298",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c299",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c300",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXCWC",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c301",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXCWC",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c302",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL883N",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c303",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c304",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c305",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c306",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c307",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c308",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c309",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c310",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c311",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c312",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c313",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c314",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c315",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c316",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c317",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c318",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c319",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c320",
    "brand": "HARLEY-DAVIDSON",
    "model": "VRSCF",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c321",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c322",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c323",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c324",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c325",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c326",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c327",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTFB",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c328",
    "brand": "HARLEY-DAVIDSON",
    "model": "IRON 883",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c329",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c330",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCUTG",
    "year": "2011",
    "batteryId": "b15"
  },
  {
    "id": "c331",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDF",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c332",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDF",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c333",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDF",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c334",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDF",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c335",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDF",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c336",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXS",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c337",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXS",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c338",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTB",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c339",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTB",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c340",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "1998",
    "batteryId": "b14"
  },
  {
    "id": "c341",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c342",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c343",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c344",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c345",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTF",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c346",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXST Y",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c347",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXST Y",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c348",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXST Y",
    "year": "2002",
    "batteryId": "b14"
  },
  {
    "id": "c349",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTB Y",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c350",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTB Y",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c351",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTD Y",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c352",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTD Y",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c353",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTD Y",
    "year": "2002",
    "batteryId": "b14"
  },
  {
    "id": "c354",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC Y",
    "year": "1999",
    "batteryId": "b14"
  },
  {
    "id": "c355",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC Y",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c356",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC Y",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c357",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC Y",
    "year": "2002",
    "batteryId": "b14"
  },
  {
    "id": "c358",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2001",
    "batteryId": "b15"
  },
  {
    "id": "c359",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2002",
    "batteryId": "b15"
  },
  {
    "id": "c360",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2003",
    "batteryId": "b15"
  },
  {
    "id": "c361",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2004",
    "batteryId": "b15"
  },
  {
    "id": "c362",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2005",
    "batteryId": "b15"
  },
  {
    "id": "c363",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRCI",
    "year": "2006",
    "batteryId": "b15"
  },
  {
    "id": "c364",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHT",
    "year": "2000",
    "batteryId": "b15"
  },
  {
    "id": "c365",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHT",
    "year": "2001",
    "batteryId": "b15"
  },
  {
    "id": "c366",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTI",
    "year": "2003",
    "batteryId": "b14"
  },
  {
    "id": "c367",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTI",
    "year": "2004",
    "batteryId": "b14"
  },
  {
    "id": "c368",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSTI",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c369",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL 883",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c370",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL883 R",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c371",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL883 R",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c372",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL883 R",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c373",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL883 R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c374",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c375",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c376",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c377",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c378",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c379",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c380",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c381",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c382",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c383",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c384",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c385",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTC",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c386",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCU",
    "year": "2006",
    "batteryId": "b15"
  },
  {
    "id": "c387",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCU",
    "year": "2007",
    "batteryId": "b15"
  },
  {
    "id": "c388",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCU",
    "year": "2008",
    "batteryId": "b15"
  },
  {
    "id": "c389",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCU",
    "year": "2009",
    "batteryId": "b15"
  },
  {
    "id": "c390",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCU",
    "year": "2010",
    "batteryId": "b15"
  },
  {
    "id": "c391",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTCU",
    "year": "2011",
    "batteryId": "b15"
  },
  {
    "id": "c392",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRS",
    "year": "2006",
    "batteryId": "b15"
  },
  {
    "id": "c393",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRS",
    "year": "2007",
    "batteryId": "b15"
  },
  {
    "id": "c394",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2006",
    "batteryId": "b15"
  },
  {
    "id": "c395",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2007",
    "batteryId": "b15"
  },
  {
    "id": "c396",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2008",
    "batteryId": "b15"
  },
  {
    "id": "c397",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2009",
    "batteryId": "b15"
  },
  {
    "id": "c398",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2010",
    "batteryId": "b15"
  },
  {
    "id": "c399",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2011",
    "batteryId": "b15"
  },
  {
    "id": "c400",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2012",
    "batteryId": "b15"
  },
  {
    "id": "c401",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2013",
    "batteryId": "b15"
  },
  {
    "id": "c402",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2014",
    "batteryId": "b15"
  },
  {
    "id": "c403",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHRC",
    "year": "2015",
    "batteryId": "b15"
  },
  {
    "id": "c404",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXST",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c405",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXST",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c406",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c407",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c408",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c409",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c410",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c411",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLSTN",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c412",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c413",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c414",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c415",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c416",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c417",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDC",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c418",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c419",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c420",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXD",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c421",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2011",
    "batteryId": "b15"
  },
  {
    "id": "c422",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2012",
    "batteryId": "b15"
  },
  {
    "id": "c423",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2013",
    "batteryId": "b15"
  },
  {
    "id": "c424",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2014",
    "batteryId": "b15"
  },
  {
    "id": "c425",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2015",
    "batteryId": "b15"
  },
  {
    "id": "c426",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2016",
    "batteryId": "b15"
  },
  {
    "id": "c427",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTK",
    "year": "2017",
    "batteryId": "b15"
  },
  {
    "id": "c428",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXCWC",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c429",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX",
    "year": "2011",
    "batteryId": "b15"
  },
  {
    "id": "c430",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX",
    "year": "2012",
    "batteryId": "b15"
  },
  {
    "id": "c431",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX",
    "year": "2013",
    "batteryId": "b15"
  },
  {
    "id": "c432",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX",
    "year": "2014",
    "batteryId": "b15"
  },
  {
    "id": "c433",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXDF",
    "year": "2011",
    "batteryId": "b14"
  },
  {
    "id": "c434",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSB",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c435",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSB",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c436",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSB",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c437",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSB",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c438",
    "brand": "HARLEY-DAVIDSON",
    "model": "XL883R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c439",
    "brand": "HARLEY-DAVIDSON",
    "model": "FXSBSE",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c440",
    "brand": "HARLEY-DAVIDSON",
    "model": "H.DAVISDON FLHTKSE",
    "year": "2013",
    "batteryId": "b15"
  },
  {
    "id": "c441",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTKSE",
    "year": "2014",
    "batteryId": "b15"
  },
  {
    "id": "c442",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX S",
    "year": "2015",
    "batteryId": "b15"
  },
  {
    "id": "c443",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX S",
    "year": "2016",
    "batteryId": "b15"
  },
  {
    "id": "c444",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHX S",
    "year": "2017",
    "batteryId": "b15"
  },
  {
    "id": "c445",
    "brand": "HARLEY-DAVIDSON",
    "model": "HARLEY DAVISDON/FXDL",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c446",
    "brand": "HARLEY-DAVIDSON",
    "model": "HARLEY DAVISDON/FXDL",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c447",
    "brand": "HARLEY-DAVIDSON",
    "model": "HARLEY DAVISDON/FXDL",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c448",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTKSE",
    "year": "2015",
    "batteryId": "b15"
  },
  {
    "id": "c449",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTKSE",
    "year": "2016",
    "batteryId": "b15"
  },
  {
    "id": "c450",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHTKSE",
    "year": "2017",
    "batteryId": "b15"
  },
  {
    "id": "c451",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHXSE",
    "year": "2014",
    "batteryId": "b15"
  },
  {
    "id": "c452",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHXSE",
    "year": "2015",
    "batteryId": "b15"
  },
  {
    "id": "c453",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHXSE",
    "year": "2016",
    "batteryId": "b15"
  },
  {
    "id": "c454",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLHXSE",
    "year": "2017",
    "batteryId": "b15"
  },
  {
    "id": "c455",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c456",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c457",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c458",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c459",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c460",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c461",
    "brand": "HONDA",
    "model": "CB600F HORNET",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c462",
    "brand": "HONDA",
    "model": "CB 650F",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c463",
    "brand": "HONDA",
    "model": "CB 650F",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c464",
    "brand": "HONDA",
    "model": "CB 650F",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c465",
    "brand": "HONDA",
    "model": "CB 650F",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c466",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c467",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c468",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c469",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c470",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c471",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c472",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c473",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c474",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c475",
    "brand": "HONDA",
    "model": "NC 700X",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c476",
    "brand": "HONDA",
    "model": "NC 700X",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c477",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c478",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c479",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c480",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c481",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c482",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c483",
    "brand": "HONDA",
    "model": "CBR 1100XX",
    "year": "2001",
    "batteryId": "b18"
  },
  {
    "id": "c484",
    "brand": "HONDA",
    "model": "CBR 1100XX",
    "year": "2002",
    "batteryId": "b18"
  },
  {
    "id": "c485",
    "brand": "HONDA",
    "model": "CBR 1100XX",
    "year": "2003",
    "batteryId": "b18"
  },
  {
    "id": "c486",
    "brand": "HONDA",
    "model": "CBR 1100XX",
    "year": "2005",
    "batteryId": "b18"
  },
  {
    "id": "c487",
    "brand": "HONDA",
    "model": "VTX 1800",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c488",
    "brand": "HONDA",
    "model": "VTX 1800",
    "year": "2002",
    "batteryId": "b14"
  },
  {
    "id": "c489",
    "brand": "HONDA",
    "model": "VTX 1800",
    "year": "2004",
    "batteryId": "b14"
  },
  {
    "id": "c490",
    "brand": "HONDA",
    "model": "VTX 1800C",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c491",
    "brand": "HONDA",
    "model": "VTX 1800C",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c492",
    "brand": "HONDA",
    "model": "VTX 1800C",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c493",
    "brand": "HONDA",
    "model": "VTX 1800C",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c494",
    "brand": "HONDA",
    "model": "CB900F",
    "year": "2002",
    "batteryId": "b17"
  },
  {
    "id": "c495",
    "brand": "HONDA",
    "model": "GOLDWING GL 1800A",
    "year": "2003",
    "batteryId": "b14"
  },
  {
    "id": "c496",
    "brand": "HONDA",
    "model": "GOLDWING GL 1800A",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c497",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c498",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c499",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c500",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c501",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c502",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c503",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c504",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c505",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c506",
    "brand": "HONDA",
    "model": "ST 1300",
    "year": "2006",
    "batteryId": "b18"
  },
  {
    "id": "c507",
    "brand": "HONDA",
    "model": "VFR 1200F",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c508",
    "brand": "HONDA",
    "model": "VFR 1200F",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c509",
    "brand": "HONDA",
    "model": "VFR 1200F",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c510",
    "brand": "HONDA",
    "model": "VFR 1200F",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c511",
    "brand": "HONDA",
    "model": "VFR 1200X",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c512",
    "brand": "HONDA",
    "model": "VFR 1200X",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c513",
    "brand": "HONDA",
    "model": "CB1100",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c514",
    "brand": "HONDA",
    "model": "CRF 1000L",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c515",
    "brand": "HONDA",
    "model": "CRF 1000L",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c516",
    "brand": "HONDA",
    "model": "CBR 600F",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c517",
    "brand": "HONDA",
    "model": "CBR 600F",
    "year": "1999",
    "batteryId": "b16"
  },
  {
    "id": "c518",
    "brand": "HONDA",
    "model": "CBR 600F",
    "year": "2000",
    "batteryId": "b16"
  },
  {
    "id": "c519",
    "brand": "HONDA",
    "model": "CBR 600F",
    "year": "2001",
    "batteryId": "b17"
  },
  {
    "id": "c520",
    "brand": "HONDA",
    "model": "CBR 600F",
    "year": "2002",
    "batteryId": "b17"
  },
  {
    "id": "c521",
    "brand": "HONDA",
    "model": "CBR 600F",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c522",
    "brand": "HONDA",
    "model": "CBR 900RR",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c523",
    "brand": "HONDA",
    "model": "CBR 900RR",
    "year": "1999",
    "batteryId": "b16"
  },
  {
    "id": "c524",
    "brand": "HONDA",
    "model": "CBR 954RR",
    "year": "2002",
    "batteryId": "b17"
  },
  {
    "id": "c525",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2003",
    "batteryId": "b17"
  },
  {
    "id": "c526",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2004",
    "batteryId": "b17"
  },
  {
    "id": "c527",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c528",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c529",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c530",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c531",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c532",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c533",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c534",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c535",
    "brand": "HONDA",
    "model": "CBR 600RR",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c536",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2004",
    "batteryId": "b17"
  },
  {
    "id": "c537",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c538",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c539",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c540",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c541",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c542",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c543",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c544",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c545",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c546",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c547",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c548",
    "brand": "HONDA",
    "model": "CB 500 X",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c549",
    "brand": "HONDA",
    "model": "CBR 500 R",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c550",
    "brand": "HONDA",
    "model": "CBR 500R",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c551",
    "brand": "HONDA",
    "model": "CBR 500R",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c552",
    "brand": "HONDA",
    "model": "CBR 500R",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c553",
    "brand": "HONDA",
    "model": "CBR 500R",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c554",
    "brand": "HONDA",
    "model": "CBR 650F",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c555",
    "brand": "HONDA",
    "model": "CBR 650F",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c556",
    "brand": "HONDA",
    "model": "CBR 650F",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c557",
    "brand": "HONDA",
    "model": "CBR 650F",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c558",
    "brand": "HONDA",
    "model": "VT600C SHADOW",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c559",
    "brand": "HONDA",
    "model": "VT600C SHADOW",
    "year": "1999",
    "batteryId": "b16"
  },
  {
    "id": "c560",
    "brand": "HONDA",
    "model": "VT600C SHADOW",
    "year": "2000",
    "batteryId": "b16"
  },
  {
    "id": "c561",
    "brand": "HUSABERG",
    "model": "HUSABERG FS 570",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c562",
    "brand": "HUSQVARNA",
    "model": "TE 510 IE",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c563",
    "brand": "HUSQVARNA",
    "model": "SM 450 R",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c564",
    "brand": "INDIAN",
    "model": "CHIEF VINTAGE",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c565",
    "brand": "INDIAN",
    "model": "CHIEF CLASSIC",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c566",
    "brand": "INDIAN",
    "model": "CHIEF CLASSIC",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c567",
    "brand": "INDIAN",
    "model": "INDIAN / CHIEF VINTAGE",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c568",
    "brand": "INDIAN",
    "model": "INDIAN / CHIEF VINTAGE",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c569",
    "brand": "INDIAN",
    "model": "SCOUT",
    "year": "2015",
    "batteryId": "b12"
  },
  {
    "id": "c570",
    "brand": "INDIAN",
    "model": "SCOUT",
    "year": "2016",
    "batteryId": "b12"
  },
  {
    "id": "c571",
    "brand": "INDIAN",
    "model": "SCOUT",
    "year": "2017",
    "batteryId": "b12"
  },
  {
    "id": "c572",
    "brand": "INDIAN",
    "model": "CHIEF CHIEFTAIN",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c573",
    "brand": "INDIAN",
    "model": "CHIEF CHIEFTAIN",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c574",
    "brand": "KAWASAKI",
    "model": "NINJA300 ABS",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c575",
    "brand": "KAWASAKI",
    "model": "VN1500",
    "year": "1998",
    "batteryId": "b13"
  },
  {
    "id": "c576",
    "brand": "KAWASAKI",
    "model": "ZX600",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c577",
    "brand": "KAWASAKI",
    "model": "VULCAN 750",
    "year": "1998",
    "batteryId": "b12"
  },
  {
    "id": "c578",
    "brand": "KAWASAKI",
    "model": "ZX 10R",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c579",
    "brand": "KAWASAKI",
    "model": "ZX 10R",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c580",
    "brand": "KAWASAKI",
    "model": "ZX 10R",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c581",
    "brand": "KAWASAKI",
    "model": "ZX 10R",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c582",
    "brand": "KAWASAKI",
    "model": "ZX 10R",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c583",
    "brand": "KAWASAKI",
    "model": "ZX 10R",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c584",
    "brand": "KAWASAKI",
    "model": "VULCAN 2000",
    "year": "2007",
    "batteryId": "b13"
  },
  {
    "id": "c585",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2006",
    "batteryId": "b16"
  },
  {
    "id": "c586",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c587",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c588",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c589",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c590",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c591",
    "brand": "KAWASAKI",
    "model": "Z 750",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c592",
    "brand": "KAWASAKI",
    "model": "Z 750",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c593",
    "brand": "KAWASAKI",
    "model": "Z 750",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c594",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c595",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c596",
    "brand": "KAWASAKI",
    "model": "NINJA 650R ABS",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c597",
    "brand": "KAWASAKI",
    "model": "NINJA 650R",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c598",
    "brand": "KAWASAKI",
    "model": "NINJA 650R",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c599",
    "brand": "KAWASAKI",
    "model": "NINJA 650R",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c600",
    "brand": "KAWASAKI",
    "model": "NINJA 650R",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c601",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c602",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c603",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c604",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c605",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c606",
    "brand": "KAWASAKI",
    "model": "Z1000 ABS",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c607",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c608",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c609",
    "brand": "KAWASAKI",
    "model": "Z1000",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c610",
    "brand": "KAWASAKI",
    "model": "Z300",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c611",
    "brand": "KAWASAKI",
    "model": "Z300",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c612",
    "brand": "KAWASAKI",
    "model": "Z300",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c613",
    "brand": "KAWASAKI",
    "model": "ER-6N",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c614",
    "brand": "KAWASAKI",
    "model": "ER-6N",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c615",
    "brand": "KAWASAKI",
    "model": "ER-6N",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c616",
    "brand": "KAWASAKI",
    "model": "ER-6N",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c617",
    "brand": "KAWASAKI",
    "model": "ER-6N",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c618",
    "brand": "KAWASAKI",
    "model": "Z750",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c619",
    "brand": "KAWASAKI",
    "model": "Z750",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c620",
    "brand": "KAWASAKI",
    "model": "Z900",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c621",
    "brand": "KAWASAKI",
    "model": "Z650",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c622",
    "brand": "KAWASAKI",
    "model": "NINJA 650",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c623",
    "brand": "KAWASAKI",
    "model": "AVA/ EN 500",
    "year": "1998",
    "batteryId": "b2"
  },
  {
    "id": "c624",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 750",
    "year": "1998",
    "batteryId": "b12"
  },
  {
    "id": "c625",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 1500",
    "year": "1998",
    "batteryId": "b13"
  },
  {
    "id": "c626",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 1500",
    "year": "1999",
    "batteryId": "b13"
  },
  {
    "id": "c627",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 1500",
    "year": "2000",
    "batteryId": "b13"
  },
  {
    "id": "c628",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 1500",
    "year": "2001",
    "batteryId": "b13"
  },
  {
    "id": "c629",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 1500",
    "year": "2003",
    "batteryId": "b13"
  },
  {
    "id": "c630",
    "brand": "KAWASAKI",
    "model": "AVA/ VN1500 MS",
    "year": "2003",
    "batteryId": "b13"
  },
  {
    "id": "c631",
    "brand": "KAWASAKI",
    "model": "AVA/ VN1500 MS",
    "year": "2004",
    "batteryId": "b13"
  },
  {
    "id": "c632",
    "brand": "KAWASAKI",
    "model": "AVA/ Z1000",
    "year": "2004",
    "batteryId": "b16"
  },
  {
    "id": "c633",
    "brand": "KAWASAKI",
    "model": "AVA/ Z1000",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c634",
    "brand": "KAWASAKI",
    "model": "AVA/ ZX 10R",
    "year": "2004",
    "batteryId": "b8"
  },
  {
    "id": "c635",
    "brand": "KAWASAKI",
    "model": "AVA/ ZX 10R",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c636",
    "brand": "KAWASAKI",
    "model": "AVA/ VN 1600 MS",
    "year": "2005",
    "batteryId": "b13"
  },
  {
    "id": "c637",
    "brand": "KAWASAKI",
    "model": "NINJA 1000",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c638",
    "brand": "KAWASAKI",
    "model": "NINJA 1000",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c639",
    "brand": "KAWASAKI",
    "model": "ZX-10R ABS",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c640",
    "brand": "KAWASAKI",
    "model": "NINJA 650",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c641",
    "brand": "KAWASAKI",
    "model": "NINJA1000",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c642",
    "brand": "KAWASAKI",
    "model": "NINJA1000",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c643",
    "brand": "KAWASAKI",
    "model": "Z1000 R ABS",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c644",
    "brand": "KAWASAKI",
    "model": "NINJA ZX-10R R",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c645",
    "brand": "KAWASAKI",
    "model": "VERSYS-X 300 A",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c646",
    "brand": "KAWASAKI",
    "model": "Z900",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c647",
    "brand": "KAWASAKI",
    "model": "VERSYS-X 300",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c648",
    "brand": "KTM",
    "model": "990 ADV DAKAR ED",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c649",
    "brand": "KTM",
    "model": "400 LC4E",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c650",
    "brand": "KTM",
    "model": "640 LC4E",
    "year": "1998",
    "batteryId": "b17"
  },
  {
    "id": "c651",
    "brand": "KTM",
    "model": "640 LC4E",
    "year": "2000",
    "batteryId": "b17"
  },
  {
    "id": "c652",
    "brand": "KTM",
    "model": "640 LC4E",
    "year": "2001",
    "batteryId": "b17"
  },
  {
    "id": "c653",
    "brand": "KTM",
    "model": "640 LC4E",
    "year": "2002",
    "batteryId": "b17"
  },
  {
    "id": "c654",
    "brand": "KTM",
    "model": "EXC 400",
    "year": "2002",
    "batteryId": "b19"
  },
  {
    "id": "c655",
    "brand": "KTM",
    "model": "EXC 520",
    "year": "2001",
    "batteryId": "b19"
  },
  {
    "id": "c656",
    "brand": "KTM",
    "model": "EXC 520",
    "year": "2002",
    "batteryId": "b19"
  },
  {
    "id": "c657",
    "brand": "KTM",
    "model": "950 ADVENTURE LC8",
    "year": "2003",
    "batteryId": "b18"
  },
  {
    "id": "c658",
    "brand": "KTM",
    "model": "950 ADVENTURE LC8",
    "year": "2004",
    "batteryId": "b18"
  },
  {
    "id": "c659",
    "brand": "KTM",
    "model": "950 ADVENTURE LC8",
    "year": "2005",
    "batteryId": "b18"
  },
  {
    "id": "c660",
    "brand": "KTM",
    "model": "EXC 450",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c661",
    "brand": "KTM",
    "model": "EXC 450",
    "year": "2006",
    "batteryId": "b19"
  },
  {
    "id": "c662",
    "brand": "KTM",
    "model": "990 SUPER DUKE",
    "year": "2005",
    "batteryId": "b18"
  },
  {
    "id": "c663",
    "brand": "KTM",
    "model": "990 SUPER DUKE",
    "year": "2006",
    "batteryId": "b18"
  },
  {
    "id": "c664",
    "brand": "KTM",
    "model": "990 SUPER DUKE",
    "year": "2007",
    "batteryId": "b18"
  },
  {
    "id": "c665",
    "brand": "KTM",
    "model": "990 SUPER DUKE",
    "year": "2008",
    "batteryId": "b18"
  },
  {
    "id": "c666",
    "brand": "KTM",
    "model": "990 SUPER DUKE",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c667",
    "brand": "KTM",
    "model": "950 SUPER ENDURO R",
    "year": "2007",
    "batteryId": "b18"
  },
  {
    "id": "c668",
    "brand": "KTM",
    "model": "690 SUPERMOTO",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c669",
    "brand": "KTM",
    "model": "690 ENDURO",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c670",
    "brand": "KTM",
    "model": "690 ENDURO",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c671",
    "brand": "KTM",
    "model": "ADVENTURE 990",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c672",
    "brand": "KTM",
    "model": "ADVENTURE 990",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c673",
    "brand": "KTM",
    "model": "ADVENTURE 990",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c674",
    "brand": "KTM",
    "model": "690 DUKE",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c675",
    "brand": "KTM",
    "model": "690 DUKE",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c676",
    "brand": "KTM",
    "model": "690 ENDURO R",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c677",
    "brand": "KTM",
    "model": "200 DUKE",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c678",
    "brand": "KTM",
    "model": "1290 SUPERDUKE R",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c679",
    "brand": "KTM",
    "model": "200 DUKE",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c680",
    "brand": "KTM",
    "model": "200 DUKE",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c681",
    "brand": "KTM",
    "model": "200 DUKE",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c682",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c683",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c684",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c685",
    "brand": "KTM",
    "model": "1290 SUPER ADVENTU",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c686",
    "brand": "KTM",
    "model": "1290 SUPER ADVENTU",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c687",
    "brand": "KTM",
    "model": "1290 SUPER DUKE GT",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c688",
    "brand": "MOTIVE MOTO GUZZI",
    "model": "MGUZZI BR CALIFORNIA EV",
    "year": "1999",
    "batteryId": "b15"
  },
  {
    "id": "c689",
    "brand": "MOTIVE MOTO GUZZI",
    "model": "MGUZZI BR CALIFORNIA EV",
    "year": "2000",
    "batteryId": "b15"
  },
  {
    "id": "c690",
    "brand": "MOTIVE MOTO GUZZI",
    "model": "MGUZZI BR CALIF JACKAL",
    "year": "2000",
    "batteryId": "b14"
  },
  {
    "id": "c691",
    "brand": "MOTIVE MOTO GUZZI",
    "model": "MGUZZI BR CALIF JACKAL",
    "year": "2001",
    "batteryId": "b14"
  },
  {
    "id": "c692",
    "brand": "MV AGUSTA",
    "model": "F4 750      ( PRATA )",
    "year": "1999",
    "batteryId": "b17"
  },
  {
    "id": "c693",
    "brand": "MV AGUSTA",
    "model": "F4 750      ( PRATA )",
    "year": "2000",
    "batteryId": "b17"
  },
  {
    "id": "c694",
    "brand": "MV AGUSTA",
    "model": "F4 750      ( PRATA )",
    "year": "2001",
    "batteryId": "b17"
  },
  {
    "id": "c695",
    "brand": "MV AGUSTA",
    "model": "F4 750      ( PRATA )",
    "year": "2002",
    "batteryId": "b17"
  },
  {
    "id": "c696",
    "brand": "MV AGUSTA",
    "model": "F4 1000R 1 1",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c697",
    "brand": "MV AGUSTA",
    "model": "F4 1000R 1 1",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c698",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 910S",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c699",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 910S",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c700",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 910S",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c701",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 910R",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c702",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 910R",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c703",
    "brand": "MV AGUSTA",
    "model": "BRUT 1078 RR",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c704",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 989R",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c705",
    "brand": "MV AGUSTA",
    "model": "F4 1078RR1 1",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c706",
    "brand": "MV AGUSTA",
    "model": "MV AGUS BRUTALE 1090RR",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c707",
    "brand": "MV AGUSTA",
    "model": "BRUT 1090RR",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c708",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 1090RR",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c709",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 1090RR",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c710",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 1090RR",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c711",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 1090R",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c712",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 1090R",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c713",
    "brand": "MV AGUSTA",
    "model": "F4 1000R",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c714",
    "brand": "MV AGUSTA",
    "model": "F4 1000R",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c715",
    "brand": "MV AGUSTA",
    "model": "F4 1000R",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c716",
    "brand": "MV AGUSTA",
    "model": "F4 1000R",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c717",
    "brand": "PEUGEOT",
    "model": "PEUGEOT ELYSEO 125",
    "year": "1999",
    "batteryId": "b2"
  },
  {
    "id": "c718",
    "brand": "PIAGGIO",
    "model": "ZIP 50 FD",
    "year": "1998",
    "batteryId": "b11"
  },
  {
    "id": "c719",
    "brand": "PIAGGIO",
    "model": "VESPA GTS 250",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c720",
    "brand": "PIAGGIO",
    "model": "VESPA GTS 250",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c721",
    "brand": "PIAGGIO",
    "model": "BV B 500",
    "year": "2007",
    "batteryId": "b11"
  },
  {
    "id": "c722",
    "brand": "PIAGGIO",
    "model": "BV B 500",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c723",
    "brand": "PIAGGIO",
    "model": "MP3 400",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c724",
    "brand": "PIAGGIO",
    "model": "BEVERLY 500 C",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c725",
    "brand": "PIAGGIO",
    "model": "BEVERLY 500 C",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c726",
    "brand": "PIAGGIO",
    "model": "MP3 300",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c727",
    "brand": "PIAGGIO",
    "model": "MP3 300LT BUSI",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c728",
    "brand": "SUZUKI",
    "model": "GSXR 750",
    "year": "2000",
    "batteryId": "b16"
  },
  {
    "id": "c729",
    "brand": "SUZUKI",
    "model": "GSXR 750",
    "year": "2004",
    "batteryId": "b16"
  },
  {
    "id": "c730",
    "brand": "SUZUKI",
    "model": "GSXR 750",
    "year": "2006",
    "batteryId": "b16"
  },
  {
    "id": "c731",
    "brand": "SUZUKI",
    "model": "GSXR 750",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c732",
    "brand": "SUZUKI",
    "model": "GSXR 750",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c733",
    "brand": "SUZUKI",
    "model": "GSXR 600",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c734",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "1999",
    "batteryId": "b18"
  },
  {
    "id": "c735",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2000",
    "batteryId": "b18"
  },
  {
    "id": "c736",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2001",
    "batteryId": "b18"
  },
  {
    "id": "c737",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2002",
    "batteryId": "b18"
  },
  {
    "id": "c738",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2003",
    "batteryId": "b18"
  },
  {
    "id": "c739",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2004",
    "batteryId": "b18"
  },
  {
    "id": "c740",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2005",
    "batteryId": "b18"
  },
  {
    "id": "c741",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2006",
    "batteryId": "b18"
  },
  {
    "id": "c742",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2007",
    "batteryId": "b18"
  },
  {
    "id": "c743",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c744",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c745",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c746",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c747",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c748",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c749",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c750",
    "brand": "SUZUKI",
    "model": "GSX 1300 R",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c751",
    "brand": "SUZUKI",
    "model": "GSXR 1000",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c752",
    "brand": "SUZUKI",
    "model": "GSXR 1000",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c753",
    "brand": "SUZUKI",
    "model": "GSXR 1000",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c754",
    "brand": "SUZUKI",
    "model": "GSXR 1000",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c755",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2006",
    "batteryId": "b16"
  },
  {
    "id": "c756",
    "brand": "SUZUKI",
    "model": "GSX1300R HAYABUSA",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c757",
    "brand": "SUZUKI",
    "model": "GSX1300R HAYABUSA",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c758",
    "brand": "SUZUKI",
    "model": "BOULEVARD M109R",
    "year": "2008",
    "batteryId": "b13"
  },
  {
    "id": "c759",
    "brand": "SUZUKI",
    "model": "DR650 SE",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c760",
    "brand": "SUZUKI",
    "model": "DL1000 VSTROM",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c761",
    "brand": "SUZUKI",
    "model": "GS500E",
    "year": "2009",
    "batteryId": "b1"
  },
  {
    "id": "c762",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2002",
    "batteryId": "b11"
  },
  {
    "id": "c763",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2003",
    "batteryId": "b11"
  },
  {
    "id": "c764",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2004",
    "batteryId": "b11"
  },
  {
    "id": "c765",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2005",
    "batteryId": "b11"
  },
  {
    "id": "c766",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c767",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2007",
    "batteryId": "b11"
  },
  {
    "id": "c768",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c769",
    "brand": "SUZUKI",
    "model": "DL1000",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c770",
    "brand": "SUZUKI",
    "model": "DL650",
    "year": "2008",
    "batteryId": "b11"
  },
  {
    "id": "c771",
    "brand": "SUZUKI",
    "model": "DL650",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c772",
    "brand": "SUZUKI",
    "model": "DL650",
    "year": "2010",
    "batteryId": "b11"
  },
  {
    "id": "c773",
    "brand": "SUZUKI",
    "model": "DL650",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c774",
    "brand": "SUZUKI",
    "model": "DL650",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c775",
    "brand": "SUZUKI",
    "model": "DL650",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c776",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c777",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "1999",
    "batteryId": "b16"
  },
  {
    "id": "c778",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2000",
    "batteryId": "b16"
  },
  {
    "id": "c779",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2001",
    "batteryId": "b16"
  },
  {
    "id": "c780",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2002",
    "batteryId": "b16"
  },
  {
    "id": "c781",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2003",
    "batteryId": "b16"
  },
  {
    "id": "c782",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2004",
    "batteryId": "b16"
  },
  {
    "id": "c783",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c784",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c785",
    "brand": "SUZUKI",
    "model": "GSX750F",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c786",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c787",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "1999",
    "batteryId": "b16"
  },
  {
    "id": "c788",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2000",
    "batteryId": "b16"
  },
  {
    "id": "c789",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2001",
    "batteryId": "b16"
  },
  {
    "id": "c790",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2002",
    "batteryId": "b16"
  },
  {
    "id": "c791",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2003",
    "batteryId": "b16"
  },
  {
    "id": "c792",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2004",
    "batteryId": "b16"
  },
  {
    "id": "c793",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c794",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2006",
    "batteryId": "b16"
  },
  {
    "id": "c795",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c796",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c797",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c798",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c799",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c800",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c801",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c802",
    "brand": "SUZUKI",
    "model": "GSXR750",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c803",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c804",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c805",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c806",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c807",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c808",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c809",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c810",
    "brand": "SUZUKI",
    "model": "GSX650F",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c811",
    "brand": "SUZUKI",
    "model": "GSR750",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c812",
    "brand": "SUZUKI",
    "model": "GSR750",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c813",
    "brand": "SUZUKI",
    "model": "GSR750",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c814",
    "brand": "SUZUKI",
    "model": "GSR750",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c815",
    "brand": "SUZUKI",
    "model": "TL1000S",
    "year": "1998",
    "batteryId": "b11"
  },
  {
    "id": "c816",
    "brand": "SUZUKI",
    "model": "TL1000S",
    "year": "2000",
    "batteryId": "b11"
  },
  {
    "id": "c817",
    "brand": "SUZUKI",
    "model": "TL1000S",
    "year": "2001",
    "batteryId": "b11"
  },
  {
    "id": "c818",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2005",
    "batteryId": "b16"
  },
  {
    "id": "c819",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2006",
    "batteryId": "b16"
  },
  {
    "id": "c820",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c821",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2008",
    "batteryId": "b16"
  },
  {
    "id": "c822",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c823",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c824",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c825",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c826",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c827",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c828",
    "brand": "SUZUKI",
    "model": "GSXR1000",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c829",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2000",
    "batteryId": "b5"
  },
  {
    "id": "c830",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2001",
    "batteryId": "b5"
  },
  {
    "id": "c831",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2002",
    "batteryId": "b5"
  },
  {
    "id": "c832",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2003",
    "batteryId": "b5"
  },
  {
    "id": "c833",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2004",
    "batteryId": "b5"
  },
  {
    "id": "c834",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2005",
    "batteryId": "b5"
  },
  {
    "id": "c835",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2006",
    "batteryId": "b5"
  },
  {
    "id": "c836",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2007",
    "batteryId": "b5"
  },
  {
    "id": "c837",
    "brand": "SUZUKI",
    "model": "DR-Z400E",
    "year": "2008",
    "batteryId": "b5"
  },
  {
    "id": "c838",
    "brand": "SUZUKI",
    "model": "GSX1250FA",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c839",
    "brand": "SUZUKI",
    "model": "GSX1250FA",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c840",
    "brand": "SUZUKI",
    "model": "GSX1250FA",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c841",
    "brand": "SUZUKI",
    "model": "GSX1250FA",
    "year": "2012",
    "batteryId": "b16"
  },
  {
    "id": "c842",
    "brand": "TRIUMPH",
    "model": "TIGER 900",
    "year": "1998",
    "batteryId": "b12"
  },
  {
    "id": "c843",
    "brand": "TRIUMPH",
    "model": "TT 600",
    "year": "2000",
    "batteryId": "b11"
  },
  {
    "id": "c844",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE",
    "year": "2001",
    "batteryId": "b11"
  },
  {
    "id": "c845",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE",
    "year": "2004",
    "batteryId": "b11"
  },
  {
    "id": "c846",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE",
    "year": "2005",
    "batteryId": "b11"
  },
  {
    "id": "c847",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c848",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c849",
    "brand": "TRIUMPH",
    "model": "BONEVILLE T100",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c850",
    "brand": "TRIUMPH",
    "model": "ROCKET III",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c851",
    "brand": "TRIUMPH",
    "model": "ROCKET III",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c852",
    "brand": "TRIUMPH",
    "model": "ROCKET III",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c853",
    "brand": "TRIUMPH",
    "model": "ROCKET III",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c854",
    "brand": "TRIUMPH",
    "model": "SPEED T 1050",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c855",
    "brand": "TRIUMPH",
    "model": "SPRINT ST 1050",
    "year": "2005",
    "batteryId": "b11"
  },
  {
    "id": "c856",
    "brand": "TRIUMPH",
    "model": "SPRINT ST 1050",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c857",
    "brand": "TRIUMPH",
    "model": "SPRINT ST 1050",
    "year": "2007",
    "batteryId": "b11"
  },
  {
    "id": "c858",
    "brand": "TRIUMPH",
    "model": "SCRAMBLER",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c859",
    "brand": "TRIUMPH",
    "model": "SCRAMBLER",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c860",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675",
    "year": "2006",
    "batteryId": "b5"
  },
  {
    "id": "c861",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675",
    "year": "2009",
    "batteryId": "b5"
  },
  {
    "id": "c862",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675",
    "year": "2013",
    "batteryId": "b5"
  },
  {
    "id": "c863",
    "brand": "TRIUMPH",
    "model": "SPEED T 1050",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c864",
    "brand": "TRIUMPH",
    "model": "SPEED T 1050",
    "year": "2011",
    "batteryId": "b11"
  },
  {
    "id": "c865",
    "brand": "TRIUMPH",
    "model": "ROCKET III TRG",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c866",
    "brand": "TRIUMPH",
    "model": "BONNEVILLET100",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c867",
    "brand": "TRIUMPH",
    "model": "TIGER EXPLORER",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c868",
    "brand": "TRIUMPH",
    "model": "TIGER EXPLORER",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c869",
    "brand": "TRIUMPH",
    "model": "TIGER EXPLORER",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c870",
    "brand": "TRIUMPH",
    "model": "ROCKETIII ROAD",
    "year": "2012",
    "batteryId": "b14"
  },
  {
    "id": "c871",
    "brand": "TRIUMPH",
    "model": "ROCKETIII ROAD",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c872",
    "brand": "TRIUMPH",
    "model": "ROCKETIII ROAD",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c873",
    "brand": "TRIUMPH",
    "model": "ROCKETIII ROAD",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c874",
    "brand": "TRIUMPH",
    "model": "ROCKETIII ROAD",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c875",
    "brand": "TRIUMPH",
    "model": "TIGER 800XC",
    "year": "2012",
    "batteryId": "b13"
  },
  {
    "id": "c876",
    "brand": "TRIUMPH",
    "model": "TIGER 800XC",
    "year": "2013",
    "batteryId": "b13"
  },
  {
    "id": "c877",
    "brand": "TRIUMPH",
    "model": "TIGER 800XC",
    "year": "2014",
    "batteryId": "b13"
  },
  {
    "id": "c878",
    "brand": "TRIUMPH",
    "model": "TIGER 800XC",
    "year": "2015",
    "batteryId": "b13"
  },
  {
    "id": "c879",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c880",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c881",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c882",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c883",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c884",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100",
    "year": "2017",
    "batteryId": "b11"
  },
  {
    "id": "c885",
    "brand": "TRIUMPH",
    "model": "TIGER 800",
    "year": "2013",
    "batteryId": "b13"
  },
  {
    "id": "c886",
    "brand": "TRIUMPH",
    "model": "TIGER 800",
    "year": "2014",
    "batteryId": "b13"
  },
  {
    "id": "c887",
    "brand": "TRIUMPH",
    "model": "TIGER 800",
    "year": "2015",
    "batteryId": "b13"
  },
  {
    "id": "c888",
    "brand": "TRIUMPH",
    "model": "TIGER EXPLORER",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c889",
    "brand": "TRIUMPH",
    "model": "TIGER EXPLORER",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c890",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675RABS",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c891",
    "brand": "TRIUMPH",
    "model": "TROPHY",
    "year": "2013",
    "batteryId": "b14"
  },
  {
    "id": "c892",
    "brand": "TRIUMPH",
    "model": "TROPHY",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c893",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c894",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675R",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c895",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675R",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c896",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675R",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c897",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675R",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c898",
    "brand": "TRIUMPH",
    "model": "THUNDERBIRD CO",
    "year": "2014",
    "batteryId": "b14"
  },
  {
    "id": "c899",
    "brand": "TRIUMPH",
    "model": "THUNDERBIRD CO",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c900",
    "brand": "TRIUMPH",
    "model": "TIGER EXPL XCA",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c901",
    "brand": "TRIUMPH",
    "model": "TIGER EXPL XCX",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c902",
    "brand": "TRIUMPH",
    "model": "THRUXTON R",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c903",
    "brand": "TRIUMPH",
    "model": "THRUXTON R",
    "year": "2017",
    "batteryId": "b11"
  },
  {
    "id": "c904",
    "brand": "TRIUMPH",
    "model": "TIGER EXPL XR",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c905",
    "brand": "TRIUMPH",
    "model": "STREET CUP",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c906",
    "brand": "TRIUMPH",
    "model": "STREET SCRAMBLER",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c907",
    "brand": "YAMAHA",
    "model": "XV 535",
    "year": "1998",
    "batteryId": "b2"
  },
  {
    "id": "c908",
    "brand": "YAMAHA",
    "model": "VMAX",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c909",
    "brand": "YAMAHA",
    "model": "VMAX",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c910",
    "brand": "YAMAHA",
    "model": "VMAX",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c911",
    "brand": "YAMAHA",
    "model": "VMAX",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c912",
    "brand": "YAMAHA",
    "model": "VMAX",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c913",
    "brand": "YAMAHA",
    "model": "YZF 600",
    "year": "2000",
    "batteryId": "b11"
  },
  {
    "id": "c914",
    "brand": "YAMAHA",
    "model": "YZF 1000",
    "year": "1998",
    "batteryId": "b11"
  },
  {
    "id": "c915",
    "brand": "YAMAHA",
    "model": "YZF 1000",
    "year": "1999",
    "batteryId": "b11"
  },
  {
    "id": "c916",
    "brand": "YAMAHA",
    "model": "YZF 1000",
    "year": "2000",
    "batteryId": "b11"
  },
  {
    "id": "c917",
    "brand": "YAMAHA",
    "model": "YZF 1000",
    "year": "2001",
    "batteryId": "b11"
  },
  {
    "id": "c918",
    "brand": "YAMAHA",
    "model": "YZF 1000",
    "year": "2002",
    "batteryId": "b11"
  },
  {
    "id": "c919",
    "brand": "YAMAHA",
    "model": "XVS 650",
    "year": "1998",
    "batteryId": "b8"
  },
  {
    "id": "c920",
    "brand": "YAMAHA",
    "model": "XVS 650",
    "year": "1999",
    "batteryId": "b8"
  },
  {
    "id": "c921",
    "brand": "YAMAHA",
    "model": "XVS 650",
    "year": "2001",
    "batteryId": "b8"
  },
  {
    "id": "c922",
    "brand": "YAMAHA",
    "model": "DRASTARXVS650",
    "year": "1998",
    "batteryId": "b8"
  },
  {
    "id": "c923",
    "brand": "YAMAHA",
    "model": "MAJESTY YP250",
    "year": "1998",
    "batteryId": "b5"
  },
  {
    "id": "c924",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "1998",
    "batteryId": "b8"
  },
  {
    "id": "c925",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "1999",
    "batteryId": "b8"
  },
  {
    "id": "c926",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2000",
    "batteryId": "b8"
  },
  {
    "id": "c927",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2001",
    "batteryId": "b8"
  },
  {
    "id": "c928",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2002",
    "batteryId": "b8"
  },
  {
    "id": "c929",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2003",
    "batteryId": "b8"
  },
  {
    "id": "c930",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2004",
    "batteryId": "b17"
  },
  {
    "id": "c931",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c932",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c933",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c934",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c935",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c936",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c937",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c938",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c939",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c940",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c941",
    "brand": "YAMAHA",
    "model": "TDM TWIN900",
    "year": "2002",
    "batteryId": "b8"
  },
  {
    "id": "c942",
    "brand": "YAMAHA",
    "model": "TDM TWIN900",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c943",
    "brand": "YAMAHA",
    "model": "TDM TWIN900",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c944",
    "brand": "YAMAHA",
    "model": "TDM TWIN900",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c945",
    "brand": "YAMAHA",
    "model": "TDM TWIN900",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c946",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2002",
    "batteryId": "b8"
  },
  {
    "id": "c947",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2003",
    "batteryId": "b8"
  },
  {
    "id": "c948",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2004",
    "batteryId": "b8"
  },
  {
    "id": "c949",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c950",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c951",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c952",
    "brand": "YAMAHA",
    "model": "DRAG STAR XVS 650",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c953",
    "brand": "YAMAHA",
    "model": "TDM 900",
    "year": "2004",
    "batteryId": "b8"
  },
  {
    "id": "c954",
    "brand": "YAMAHA",
    "model": "TDM 900",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c955",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2005",
    "batteryId": "b9"
  },
  {
    "id": "c956",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2006",
    "batteryId": "b17"
  },
  {
    "id": "c957",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c958",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2008",
    "batteryId": "b17"
  },
  {
    "id": "c959",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2009",
    "batteryId": "b17"
  },
  {
    "id": "c960",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c961",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c962",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c963",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c964",
    "brand": "YAMAHA",
    "model": "YZF R1 SPV",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c965",
    "brand": "YAMAHA",
    "model": "FAZER FZ6 SHG",
    "year": "2006",
    "batteryId": "b8"
  },
  {
    "id": "c966",
    "brand": "YAMAHA",
    "model": "FAZER FZ6 SHG",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c967",
    "brand": "YAMAHA",
    "model": "FAZER FZ6 SHG",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c968",
    "brand": "YAMAHA",
    "model": "FAZER FZ6 NHG",
    "year": "2005",
    "batteryId": "b8"
  },
  {
    "id": "c969",
    "brand": "YAMAHA",
    "model": "FAZER FZ6 NHG",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c970",
    "brand": "YAMAHA",
    "model": "FAZER FZ6 NHG",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c971",
    "brand": "YAMAHA",
    "model": "FZ6 R",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c972",
    "brand": "YAMAHA",
    "model": "XP530 T-MAX",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c973",
    "brand": "YAMAHA",
    "model": "MT07",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c974",
    "brand": "YAMAHA",
    "model": "MT07",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c975",
    "brand": "YAMAHA",
    "model": "MT07",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c976",
    "brand": "YAMAHA",
    "model": "MT07 ABS",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c977",
    "brand": "YAMAHA",
    "model": "MT07 ABS",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c978",
    "brand": "YAMAHA",
    "model": "MT07 ABS",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c979",
    "brand": "YAMAHA",
    "model": "MT07 ABS",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c980",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c981",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c982",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c983",
    "brand": "YAMAHA",
    "model": "MT-03",
    "year": "2007",
    "batteryId": "b9"
  },
  {
    "id": "c984",
    "brand": "YAMAHA",
    "model": "MT-03",
    "year": "2008",
    "batteryId": "b9"
  },
  {
    "id": "c985",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c986",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c987",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c988",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2012",
    "batteryId": "b8"
  },
  {
    "id": "c989",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c990",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c991",
    "brand": "YAMAHA",
    "model": "XJ6 N",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c992",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "1998",
    "batteryId": "b16"
  },
  {
    "id": "c993",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "1999",
    "batteryId": "b16"
  },
  {
    "id": "c994",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "2000",
    "batteryId": "b16"
  },
  {
    "id": "c995",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "2001",
    "batteryId": "b16"
  },
  {
    "id": "c996",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "2002",
    "batteryId": "b16"
  },
  {
    "id": "c997",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "2003",
    "batteryId": "b16"
  },
  {
    "id": "c998",
    "brand": "YAMAHA",
    "model": "XT 600 E",
    "year": "2004",
    "batteryId": "b16"
  },
  {
    "id": "c999",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2004",
    "batteryId": "b9"
  },
  {
    "id": "c1000",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2005",
    "batteryId": "b9"
  },
  {
    "id": "c1001",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2006",
    "batteryId": "b9"
  },
  {
    "id": "c1002",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2007",
    "batteryId": "b9"
  },
  {
    "id": "c1003",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2008",
    "batteryId": "b9"
  },
  {
    "id": "c1004",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2009",
    "batteryId": "b9"
  },
  {
    "id": "c1005",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2010",
    "batteryId": "b9"
  },
  {
    "id": "c1006",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2011",
    "batteryId": "b9"
  },
  {
    "id": "c1007",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2012",
    "batteryId": "b9"
  },
  {
    "id": "c1008",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2013",
    "batteryId": "b9"
  },
  {
    "id": "c1009",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2014",
    "batteryId": "b9"
  },
  {
    "id": "c1010",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2015",
    "batteryId": "b9"
  },
  {
    "id": "c1011",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2016",
    "batteryId": "b9"
  },
  {
    "id": "c1012",
    "brand": "YAMAHA",
    "model": "XT 660R",
    "year": "2017",
    "batteryId": "b9"
  },
  {
    "id": "c1013",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2010",
    "batteryId": "b16"
  },
  {
    "id": "c1014",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2011",
    "batteryId": "b16"
  },
  {
    "id": "c1015",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c1016",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c1017",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1018",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c1019",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1020",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "1998",
    "batteryId": "b8"
  },
  {
    "id": "c1021",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "1999",
    "batteryId": "b8"
  },
  {
    "id": "c1022",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2000",
    "batteryId": "b8"
  },
  {
    "id": "c1023",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2001",
    "batteryId": "b9"
  },
  {
    "id": "c1024",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2002",
    "batteryId": "b9"
  },
  {
    "id": "c1025",
    "brand": "YAMAHA",
    "model": "YZF R6",
    "year": "2003",
    "batteryId": "b9"
  },
  {
    "id": "c1026",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1027",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1028",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1029",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c1030",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c1031",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1032",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c1033",
    "brand": "YAMAHA",
    "model": "XVS950A MIDN.STAR",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1034",
    "brand": "YAMAHA",
    "model": "XT660Z TENERE ABS",
    "year": "2014",
    "batteryId": "b9"
  },
  {
    "id": "c1035",
    "brand": "YAMAHA",
    "model": "XT660Z TENERE ABS",
    "year": "2015",
    "batteryId": "b9"
  },
  {
    "id": "c1036",
    "brand": "YAMAHA",
    "model": "XT660Z TENERE ABS",
    "year": "2016",
    "batteryId": "b9"
  },
  {
    "id": "c1037",
    "brand": "BMW",
    "model": "K1200 GT",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c1038",
    "brand": "BMW",
    "model": "R1200 GS",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c1039",
    "brand": "BMW",
    "model": "R1200 GS",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1040",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2004",
    "batteryId": "b3"
  },
  {
    "id": "c1041",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2005",
    "batteryId": "b3"
  },
  {
    "id": "c1042",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2006",
    "batteryId": "b3"
  },
  {
    "id": "c1043",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2007",
    "batteryId": "b3"
  },
  {
    "id": "c1044",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2008",
    "batteryId": "b3"
  },
  {
    "id": "c1045",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2009",
    "batteryId": "b3"
  },
  {
    "id": "c1046",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2010",
    "batteryId": "b3"
  },
  {
    "id": "c1047",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2011",
    "batteryId": "b3"
  },
  {
    "id": "c1048",
    "brand": "BMW",
    "model": "R1200 RT",
    "year": "2013",
    "batteryId": "b3"
  },
  {
    "id": "c1049",
    "brand": "BMW",
    "model": "K1200 S",
    "year": "2005",
    "batteryId": "b3"
  },
  {
    "id": "c1050",
    "brand": "BMW",
    "model": "K1200 R",
    "year": "2005",
    "batteryId": "b3"
  },
  {
    "id": "c1051",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1052",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1053",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1054",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c1055",
    "brand": "BMW",
    "model": "R1200 GS ADVENTURE",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c1056",
    "brand": "BMW",
    "model": "G650 X COUNTRY",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c1057",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1058",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1059",
    "brand": "BMW",
    "model": "K 1600 GTL",
    "year": "2011",
    "batteryId": "b3"
  },
  {
    "id": "c1060",
    "brand": "BMW",
    "model": "R1200 GS",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c1061",
    "brand": "BMW",
    "model": "R1200 GS",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1062",
    "brand": "BMW",
    "model": "R1200 GS",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c1063",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c1064",
    "brand": "BMW",
    "model": "K1600 GTL EXCLUSIV",
    "year": "2013",
    "batteryId": "b3"
  },
  {
    "id": "c1065",
    "brand": "BMW",
    "model": "K1600 GTL EXCLUSIV",
    "year": "2014",
    "batteryId": "b3"
  },
  {
    "id": "c1066",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c1067",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1068",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1069",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2020",
    "batteryId": "b17"
  },
  {
    "id": "c1070",
    "brand": "BMW",
    "model": "S1000 R",
    "year": "2021",
    "batteryId": "b17"
  },
  {
    "id": "c1071",
    "brand": "BMW",
    "model": "F700 GS",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1072",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2018",
    "batteryId": "b16"
  },
  {
    "id": "c1073",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2019",
    "batteryId": "b16"
  },
  {
    "id": "c1074",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2020",
    "batteryId": "b16"
  },
  {
    "id": "c1075",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2021",
    "batteryId": "b16"
  },
  {
    "id": "c1076",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2022",
    "batteryId": "b16"
  },
  {
    "id": "c1077",
    "brand": "BMW",
    "model": "G310 R",
    "year": "2023",
    "batteryId": "b16"
  },
  {
    "id": "c1078",
    "brand": "BMW",
    "model": "S1000 RR",
    "year": "2016",
    "batteryId": "b19"
  },
  {
    "id": "c1079",
    "brand": "BMW",
    "model": "K1600 BAGGER",
    "year": "2017",
    "batteryId": "b13"
  },
  {
    "id": "c1080",
    "brand": "BMW",
    "model": "K1600 BAGGER",
    "year": "2018",
    "batteryId": "b13"
  },
  {
    "id": "c1081",
    "brand": "BMW",
    "model": "K1600 BAGGER",
    "year": "2019",
    "batteryId": "b13"
  },
  {
    "id": "c1082",
    "brand": "BMW",
    "model": "K1600 BAGGER",
    "year": "2021",
    "batteryId": "b13"
  },
  {
    "id": "c1083",
    "brand": "BMW",
    "model": "K1600 BAGGER",
    "year": "2022",
    "batteryId": "b13"
  },
  {
    "id": "c1084",
    "brand": "BMW",
    "model": "K1600 GTL",
    "year": "2017",
    "batteryId": "b3"
  },
  {
    "id": "c1085",
    "brand": "DUCATI",
    "model": "MULTISTRADA V4 S",
    "year": "2021",
    "batteryId": "b8"
  },
  {
    "id": "c1086",
    "brand": "DUCATI",
    "model": "MULTISTRADA V4 S",
    "year": "2022",
    "batteryId": "b8"
  },
  {
    "id": "c1087",
    "brand": "DUCATI",
    "model": "MULTISTRADA V4 S",
    "year": "2023",
    "batteryId": "b8"
  },
  {
    "id": "c1088",
    "brand": "DUCATI",
    "model": "MONSTER",
    "year": "2022",
    "batteryId": "b8"
  },
  {
    "id": "c1089",
    "brand": "DUCATI",
    "model": "MULTISTRADA V2 S",
    "year": "2022",
    "batteryId": "b8"
  },
  {
    "id": "c1090",
    "brand": "DUCATI",
    "model": "SUPERBIKE 1098",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c1091",
    "brand": "DUCATI",
    "model": "MTS 1200S SPORT",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c1092",
    "brand": "DUCATI",
    "model": "MTS 1200 ABS",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c1093",
    "brand": "DUCATI",
    "model": "DIAVEL CARBON",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c1094",
    "brand": "DUCATI",
    "model": "MLTSTRAD 1200ST",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c1095",
    "brand": "DUCATI",
    "model": "MTS 1200 S T",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c1096",
    "brand": "DUCATI",
    "model": "MTS 1200 S T",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c1097",
    "brand": "DUCATI",
    "model": "MTS 1200 S T",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1098",
    "brand": "DUCATI",
    "model": "MTS 1200 S PP",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c1099",
    "brand": "DUCATI",
    "model": "MTS 1200 S PP",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1100",
    "brand": "DUCATI",
    "model": "MTS 1200 S",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1101",
    "brand": "DUCATI",
    "model": "MTS 1200 S",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c1102",
    "brand": "DUCATI",
    "model": "MTS 1200 S",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c1103",
    "brand": "DUCATI",
    "model": "MTS 1200 ENDURO",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c1104",
    "brand": "DUCATI",
    "model": "MTS 1200 E ENDURO",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c1105",
    "brand": "DUCATI",
    "model": "MTS 1200 E ENDURO",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c1106",
    "brand": "DUCATI",
    "model": "MTS 1200 E ENDURO",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1107",
    "brand": "DUCATI",
    "model": "MTS 1200 E ENDURO",
    "year": "2019",
    "batteryId": "b8"
  },
  {
    "id": "c1108",
    "brand": "DUCATI",
    "model": "MULTISTRADA 950",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c1109",
    "brand": "DUCATI",
    "model": "MULTISTRADA 950",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1110",
    "brand": "DUCATI",
    "model": "MULTISTRADA 950",
    "year": "2019",
    "batteryId": "b8"
  },
  {
    "id": "c1111",
    "brand": "DUCATI",
    "model": "SUPERSPORT S",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1112",
    "brand": "DUCATI",
    "model": "SUPERSPORT S",
    "year": "2019",
    "batteryId": "b8"
  },
  {
    "id": "c1113",
    "brand": "DUCATI",
    "model": "MTS 1260 S",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1114",
    "brand": "DUCATI",
    "model": "MTS 1260 S",
    "year": "2019",
    "batteryId": "b8"
  },
  {
    "id": "c1115",
    "brand": "DUCATI",
    "model": "MTS 1260",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1116",
    "brand": "DUCATI",
    "model": "MTS 1260 S PT",
    "year": "2019",
    "batteryId": "b8"
  },
  {
    "id": "c1117",
    "brand": "DUCATI",
    "model": "MTS 1260 S PT",
    "year": "2020",
    "batteryId": "b8"
  },
  {
    "id": "c1118",
    "brand": "DUCATI",
    "model": "MTS 1260 S PT",
    "year": "2021",
    "batteryId": "b8"
  },
  {
    "id": "c1119",
    "brand": "DUCATI",
    "model": "MULTISTRADA 950 S",
    "year": "2020",
    "batteryId": "b8"
  },
  {
    "id": "c1120",
    "brand": "DUCATI",
    "model": "MULTISTRADA 950 S",
    "year": "2021",
    "batteryId": "b8"
  },
  {
    "id": "c1121",
    "brand": "DUCATI",
    "model": "MULTISTRADA 950 S",
    "year": "2022",
    "batteryId": "b8"
  },
  {
    "id": "c1122",
    "brand": "DUCATI",
    "model": "HYPERMOTARD1100",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c1123",
    "brand": "DUCATI",
    "model": "HYPERMOTAR1100S",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c1124",
    "brand": "DUCATI",
    "model": "MULTSTRADA1100",
    "year": "2007",
    "batteryId": "b8"
  },
  {
    "id": "c1125",
    "brand": "DUCATI",
    "model": "MULTSTRADA1100",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c1126",
    "brand": "DUCATI",
    "model": "STREETFIGHTER",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c1127",
    "brand": "DUCATI",
    "model": "STREETFIGHTER",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c1128",
    "brand": "DUCATI",
    "model": "MONSTER 696 ABS",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c1129",
    "brand": "DUCATI",
    "model": "MONSTER 696 ABS",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c1130",
    "brand": "DUCATI",
    "model": "MONSTER 1100S",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c1131",
    "brand": "DUCATI",
    "model": "MONSTER 1100S",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c1132",
    "brand": "DUCATI",
    "model": "HYM 1100 EVO",
    "year": "2010",
    "batteryId": "b8"
  },
  {
    "id": "c1133",
    "brand": "DUCATI",
    "model": "HYM 1100 EVO",
    "year": "2011",
    "batteryId": "b8"
  },
  {
    "id": "c1134",
    "brand": "DUCATI",
    "model": "DIAVEL",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1135",
    "brand": "DUCATI",
    "model": "DIAVEL CARBON ABS",
    "year": "2012",
    "batteryId": "b8"
  },
  {
    "id": "c1136",
    "brand": "DUCATI",
    "model": "DIAVEL CARBON ABS",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c1137",
    "brand": "DUCATI",
    "model": "DIAVEL CARBON ABS",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c1138",
    "brand": "DUCATI",
    "model": "DIAVEL CROMO ABS",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c1139",
    "brand": "DUCATI",
    "model": "DIAVEL AMG S.E",
    "year": "2012",
    "batteryId": "b8"
  },
  {
    "id": "c1140",
    "brand": "DUCATI",
    "model": "MONSTER 796 ABS",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c1141",
    "brand": "DUCATI",
    "model": "MONSTER 796 ABS",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c1142",
    "brand": "DUCATI",
    "model": "MONSTER 1200",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1143",
    "brand": "DUCATI",
    "model": "MONSTER 821",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1144",
    "brand": "DUCATI",
    "model": "MONSTER 821",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c1145",
    "brand": "DUCATI",
    "model": "MONSTER 797",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c1146",
    "brand": "DUCATI",
    "model": "MONSTER 797",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1147",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLST",
    "year": "2007",
    "batteryId": "b14"
  },
  {
    "id": "c1148",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLST",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c1149",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLST",
    "year": "2009",
    "batteryId": "b14"
  },
  {
    "id": "c1150",
    "brand": "HARLEY-DAVIDSON",
    "model": "FLST",
    "year": "2010",
    "batteryId": "b14"
  },
  {
    "id": "c1151",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1152",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2006",
    "batteryId": "b19"
  },
  {
    "id": "c1153",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2007",
    "batteryId": "b19"
  },
  {
    "id": "c1154",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c1155",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1156",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1157",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c1158",
    "brand": "HONDA",
    "model": "BIZ 125 KS",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1159",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1160",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2006",
    "batteryId": "b19"
  },
  {
    "id": "c1161",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2007",
    "batteryId": "b19"
  },
  {
    "id": "c1162",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c1163",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1164",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1165",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c1166",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1167",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1168",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1169",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1170",
    "brand": "HONDA",
    "model": "BIZ 125 MAIS",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1171",
    "brand": "HONDA",
    "model": "BIZ 125 MAIS",
    "year": "2006",
    "batteryId": "b19"
  },
  {
    "id": "c1172",
    "brand": "HONDA",
    "model": "BIZ 125 MAIS",
    "year": "2007",
    "batteryId": "b19"
  },
  {
    "id": "c1173",
    "brand": "HONDA",
    "model": "BIZ 125 MAIS",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c1174",
    "brand": "HONDA",
    "model": "BIZ 125 MAIS",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1175",
    "brand": "HONDA",
    "model": "BIZ 125 MAIS",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1176",
    "brand": "HONDA",
    "model": "BIZ 100 ES",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1177",
    "brand": "HONDA",
    "model": "BIZ 100 ES",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1178",
    "brand": "HONDA",
    "model": "BIZ 100 ES",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1179",
    "brand": "HONDA",
    "model": "BIZ 100 ES",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1180",
    "brand": "HONDA",
    "model": "BIZ 100 ES",
    "year": "2016",
    "batteryId": "b19"
  },
  {
    "id": "c1181",
    "brand": "HONDA",
    "model": "BIZ 100 KS",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1182",
    "brand": "HONDA",
    "model": "BIZ 100 KS",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1183",
    "brand": "HONDA",
    "model": "BIZ 100 KS",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1184",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1185",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2016",
    "batteryId": "b19"
  },
  {
    "id": "c1186",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2017",
    "batteryId": "b19"
  },
  {
    "id": "c1187",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2018",
    "batteryId": "b19"
  },
  {
    "id": "c1188",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2019",
    "batteryId": "b19"
  },
  {
    "id": "c1189",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2020",
    "batteryId": "b19"
  },
  {
    "id": "c1190",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2021",
    "batteryId": "b19"
  },
  {
    "id": "c1191",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2022",
    "batteryId": "b19"
  },
  {
    "id": "c1192",
    "brand": "HONDA",
    "model": "BIZ 125",
    "year": "2023",
    "batteryId": "b19"
  },
  {
    "id": "c1193",
    "brand": "HONDA",
    "model": "CB500",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c1194",
    "brand": "HONDA",
    "model": "FURY",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1195",
    "brand": "HONDA",
    "model": "FURY",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1196",
    "brand": "HONDA",
    "model": "CB 650F",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1197",
    "brand": "HONDA",
    "model": "CB 650F",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1198",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c1199",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1200",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c1201",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2018",
    "batteryId": "b18"
  },
  {
    "id": "c1202",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2019",
    "batteryId": "b18"
  },
  {
    "id": "c1203",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2020",
    "batteryId": "b18"
  },
  {
    "id": "c1204",
    "brand": "HONDA",
    "model": "SH 300I",
    "year": "2021",
    "batteryId": "b18"
  },
  {
    "id": "c1205",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1206",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1207",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2020",
    "batteryId": "b17"
  },
  {
    "id": "c1208",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2021",
    "batteryId": "b17"
  },
  {
    "id": "c1209",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2022",
    "batteryId": "b17"
  },
  {
    "id": "c1210",
    "brand": "HONDA",
    "model": "CB 500F",
    "year": "2023",
    "batteryId": "b17"
  },
  {
    "id": "c1211",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1212",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1213",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2020",
    "batteryId": "b17"
  },
  {
    "id": "c1214",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2021",
    "batteryId": "b17"
  },
  {
    "id": "c1215",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2022",
    "batteryId": "b17"
  },
  {
    "id": "c1216",
    "brand": "HONDA",
    "model": "CB 500X",
    "year": "2023",
    "batteryId": "b17"
  },
  {
    "id": "c1217",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2004",
    "batteryId": "b19"
  },
  {
    "id": "c1218",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1219",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2006",
    "batteryId": "b19"
  },
  {
    "id": "c1220",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2007",
    "batteryId": "b19"
  },
  {
    "id": "c1221",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c1222",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1223",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1224",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c1225",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1226",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1227",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1228",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1229",
    "brand": "HONDA",
    "model": "NXR125 BROS CARGO",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1230",
    "brand": "HONDA",
    "model": "CG150 TITAN MIXESD",
    "year": "2008",
    "batteryId": "b19"
  },
  {
    "id": "c1231",
    "brand": "HONDA",
    "model": "CG150 TITAN MIXESD",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1232",
    "brand": "HONDA",
    "model": "CG150 TITAN MIXESD",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1233",
    "brand": "HONDA",
    "model": "NC 700X",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1234",
    "brand": "HONDA",
    "model": "CTX 700N",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c1235",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2018",
    "batteryId": "b18"
  },
  {
    "id": "c1236",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2019",
    "batteryId": "b18"
  },
  {
    "id": "c1237",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2020",
    "batteryId": "b18"
  },
  {
    "id": "c1238",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2021",
    "batteryId": "b18"
  },
  {
    "id": "c1239",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2022",
    "batteryId": "b18"
  },
  {
    "id": "c1240",
    "brand": "HONDA",
    "model": "NC 750X",
    "year": "2023",
    "batteryId": "b18"
  },
  {
    "id": "c1241",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1242",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP",
    "year": "2012",
    "batteryId": "b18"
  },
  {
    "id": "c1243",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP",
    "year": "2013",
    "batteryId": "b18"
  },
  {
    "id": "c1244",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1245",
    "brand": "HONDA",
    "model": "XL 700V TRANSALP E",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1246",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1247",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1248",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2011",
    "batteryId": "b19"
  },
  {
    "id": "c1249",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1250",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1251",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1252",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1253",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2016",
    "batteryId": "b19"
  },
  {
    "id": "c1254",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2017",
    "batteryId": "b19"
  },
  {
    "id": "c1255",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "2018",
    "batteryId": "b19"
  },
  {
    "id": "c1256",
    "brand": "HONDA",
    "model": "PCX 150",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1257",
    "brand": "HONDA",
    "model": "GOLDWING GL 1800",
    "year": "2004",
    "batteryId": "b14"
  },
  {
    "id": "c1258",
    "brand": "HONDA",
    "model": "GOLDWING GL 1800",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c1259",
    "brand": "HONDA",
    "model": "GOLDWING GL 1800",
    "year": "2006",
    "batteryId": "b14"
  },
  {
    "id": "c1260",
    "brand": "HONDA",
    "model": "GOLDWING GL 1800",
    "year": "2008",
    "batteryId": "b14"
  },
  {
    "id": "c1261",
    "brand": "HONDA",
    "model": "GOLDWING GL1800A",
    "year": "2005",
    "batteryId": "b14"
  },
  {
    "id": "c1262",
    "brand": "HONDA",
    "model": "GL1800 GOLD WING",
    "year": "2018",
    "batteryId": "b14"
  },
  {
    "id": "c1263",
    "brand": "HONDA",
    "model": "CB1300F",
    "year": "2007",
    "batteryId": "b18"
  },
  {
    "id": "c1264",
    "brand": "HONDA",
    "model": "CB1300F",
    "year": "2008",
    "batteryId": "b18"
  },
  {
    "id": "c1265",
    "brand": "HONDA",
    "model": "SH 150I",
    "year": "2017",
    "batteryId": "b19"
  },
  {
    "id": "c1266",
    "brand": "HONDA",
    "model": "SH 150I",
    "year": "2018",
    "batteryId": "b19"
  },
  {
    "id": "c1267",
    "brand": "HONDA",
    "model": "SH 150I",
    "year": "2019",
    "batteryId": "b19"
  },
  {
    "id": "c1268",
    "brand": "HONDA",
    "model": "SH 150I",
    "year": "2020",
    "batteryId": "b19"
  },
  {
    "id": "c1269",
    "brand": "HONDA",
    "model": "SH 150I",
    "year": "2021",
    "batteryId": "b19"
  },
  {
    "id": "c1270",
    "brand": "HONDA",
    "model": "GL1800GOLDWING/T",
    "year": "2018",
    "batteryId": "b14"
  },
  {
    "id": "c1271",
    "brand": "HONDA",
    "model": "GL1800GOLDWING/T",
    "year": "2019",
    "batteryId": "b14"
  },
  {
    "id": "c1272",
    "brand": "HONDA",
    "model": "GL1800GOLDWING/T",
    "year": "2021",
    "batteryId": "b14"
  },
  {
    "id": "c1273",
    "brand": "HONDA",
    "model": "GL1800GOLDWING/T",
    "year": "2022",
    "batteryId": "b14"
  },
  {
    "id": "c1274",
    "brand": "HONDA",
    "model": "GL1800GOLDWING/T",
    "year": "2023",
    "batteryId": "b14"
  },
  {
    "id": "c1275",
    "brand": "HONDA",
    "model": "XRE 300 RR AMB",
    "year": "2020",
    "batteryId": "b19"
  },
  {
    "id": "c1276",
    "brand": "HONDA",
    "model": "XRE 300 RR AMB",
    "year": "2021",
    "batteryId": "b19"
  },
  {
    "id": "c1277",
    "brand": "HONDA",
    "model": "XR 650 L",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c1278",
    "brand": "HONDA",
    "model": "NXR125 BROS KS",
    "year": "2004",
    "batteryId": "b19"
  },
  {
    "id": "c1279",
    "brand": "HONDA",
    "model": "NXR125 BROS KS",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1280",
    "brand": "HONDA",
    "model": "NXR125 BROS KS",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1281",
    "brand": "HONDA",
    "model": "NXR125 BROS KS",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1282",
    "brand": "HONDA",
    "model": "NXR125 BROS KS",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1283",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2004",
    "batteryId": "b19"
  },
  {
    "id": "c1284",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1285",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2006",
    "batteryId": "b19"
  },
  {
    "id": "c1286",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1287",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2013",
    "batteryId": "b19"
  },
  {
    "id": "c1288",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2014",
    "batteryId": "b19"
  },
  {
    "id": "c1289",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2015",
    "batteryId": "b19"
  },
  {
    "id": "c1290",
    "brand": "HONDA",
    "model": "NXR125 BROS ES",
    "year": "2016",
    "batteryId": "b19"
  },
  {
    "id": "c1291",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c1292",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2012",
    "batteryId": "b17"
  },
  {
    "id": "c1293",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c1294",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c1295",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c1296",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c1297",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1298",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1299",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2020",
    "batteryId": "b17"
  },
  {
    "id": "c1300",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2021",
    "batteryId": "b17"
  },
  {
    "id": "c1301",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2022",
    "batteryId": "b17"
  },
  {
    "id": "c1302",
    "brand": "HONDA",
    "model": "CB 1000R",
    "year": "2023",
    "batteryId": "b17"
  },
  {
    "id": "c1303",
    "brand": "HONDA",
    "model": "CBR 500R",
    "year": "2013",
    "batteryId": "b17"
  },
  {
    "id": "c1304",
    "brand": "HONDA",
    "model": "CBR 500R",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1305",
    "brand": "HONDA",
    "model": "CBR 650F",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1306",
    "brand": "HONDA",
    "model": "CBR 650F",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1307",
    "brand": "HONDA",
    "model": "CBR 1000RR SP",
    "year": "2017",
    "batteryId": "b19"
  },
  {
    "id": "c1308",
    "brand": "HONDA",
    "model": "CBR 1000RR SP",
    "year": "2018",
    "batteryId": "b19"
  },
  {
    "id": "c1309",
    "brand": "HONDA",
    "model": "CBR 1000RR SP",
    "year": "2019",
    "batteryId": "b19"
  },
  {
    "id": "c1310",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2017",
    "batteryId": "b19"
  },
  {
    "id": "c1311",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2018",
    "batteryId": "b19"
  },
  {
    "id": "c1312",
    "brand": "HONDA",
    "model": "CBR 1000RR",
    "year": "2019",
    "batteryId": "b19"
  },
  {
    "id": "c1313",
    "brand": "HONDA",
    "model": "VT600C SHADOW",
    "year": "2004",
    "batteryId": "b17"
  },
  {
    "id": "c1314",
    "brand": "HONDA",
    "model": "VT600C SHADOW",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c1315",
    "brand": "HONDA",
    "model": "CB 1100",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c1316",
    "brand": "HONDA",
    "model": "BIZ KELLE 125 TRI",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1317",
    "brand": "HONDA",
    "model": "BIZ KELLE 125 TRI",
    "year": "2012",
    "batteryId": "b19"
  },
  {
    "id": "c1318",
    "brand": "KTM",
    "model": "1290 SUPER DUKE RB",
    "year": "2022",
    "batteryId": "b18"
  },
  {
    "id": "c1319",
    "brand": "KTM",
    "model": "1290 SUPER DUKE RO",
    "year": "2022",
    "batteryId": "b18"
  },
  {
    "id": "c1320",
    "brand": "KTM",
    "model": "1290 SUPER ADV SO",
    "year": "2022",
    "batteryId": "b18"
  },
  {
    "id": "c1321",
    "brand": "KTM",
    "model": "ADVENTURE R 640",
    "year": "2005",
    "batteryId": "b17"
  },
  {
    "id": "c1322",
    "brand": "KTM",
    "model": "ADVENTURE R 640",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c1323",
    "brand": "KTM",
    "model": "950 ADVENTURE LC8",
    "year": "2004",
    "batteryId": "b19"
  },
  {
    "id": "c1324",
    "brand": "KTM",
    "model": "950 ADVENTURE LC8",
    "year": "2005",
    "batteryId": "b19"
  },
  {
    "id": "c1325",
    "brand": "KTM",
    "model": "EXC 450",
    "year": "2009",
    "batteryId": "b19"
  },
  {
    "id": "c1326",
    "brand": "KTM",
    "model": "990 ADVENTURE LC8",
    "year": "2006",
    "batteryId": "b18"
  },
  {
    "id": "c1327",
    "brand": "KTM",
    "model": "990 ADVENTURE LC8",
    "year": "2007",
    "batteryId": "b18"
  },
  {
    "id": "c1328",
    "brand": "KTM",
    "model": "990 ADVENTURE LC8",
    "year": "2008",
    "batteryId": "b18"
  },
  {
    "id": "c1329",
    "brand": "KTM",
    "model": "990 ADVENTURE LC8",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1330",
    "brand": "KTM",
    "model": "990 ADVENTURE LC8",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1331",
    "brand": "KTM",
    "model": "690 SUPERMOTO",
    "year": "2007",
    "batteryId": "b17"
  },
  {
    "id": "c1332",
    "brand": "KTM",
    "model": "690 ENDURO",
    "year": "2010",
    "batteryId": "b17"
  },
  {
    "id": "c1333",
    "brand": "KTM",
    "model": "1190 RC8",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1334",
    "brand": "KTM",
    "model": "1190 RC8",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1335",
    "brand": "KTM",
    "model": "990 SUPERMOTO T",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1336",
    "brand": "KTM",
    "model": "990 SUPERMOTO T",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1337",
    "brand": "KTM",
    "model": "990 SUPERMOTO T",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1338",
    "brand": "KTM",
    "model": "ADVENTURE 990",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1339",
    "brand": "KTM",
    "model": "990 ADV ABS",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1340",
    "brand": "KTM",
    "model": "990 ADV ABS",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1341",
    "brand": "KTM",
    "model": "990 SUPERMOTO R",
    "year": "2010",
    "batteryId": "b18"
  },
  {
    "id": "c1342",
    "brand": "KTM",
    "model": "1190 ADVENTURE",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1343",
    "brand": "KTM",
    "model": "1190 ADVENTURE",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c1344",
    "brand": "KTM",
    "model": "1190 ADVENTURE R",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1345",
    "brand": "KTM",
    "model": "1190 ADVENTURE R",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1346",
    "brand": "KTM",
    "model": "200 DUKE",
    "year": "2018",
    "batteryId": "b16"
  },
  {
    "id": "c1347",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2018",
    "batteryId": "b16"
  },
  {
    "id": "c1348",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2019",
    "batteryId": "b16"
  },
  {
    "id": "c1349",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2020",
    "batteryId": "b16"
  },
  {
    "id": "c1350",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2021",
    "batteryId": "b16"
  },
  {
    "id": "c1351",
    "brand": "KTM",
    "model": "390 DUKE",
    "year": "2022",
    "batteryId": "b16"
  },
  {
    "id": "c1352",
    "brand": "KTM",
    "model": "1290 SUPER ADV S",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c1353",
    "brand": "KTM",
    "model": "1290 SUPER ADV S",
    "year": "2019",
    "batteryId": "b18"
  },
  {
    "id": "c1354",
    "brand": "KTM",
    "model": "1290 SUPER ADV R",
    "year": "2017",
    "batteryId": "b18"
  },
  {
    "id": "c1355",
    "brand": "KTM",
    "model": "1290 SUPER ADV R",
    "year": "2018",
    "batteryId": "b18"
  },
  {
    "id": "c1356",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 800",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c1357",
    "brand": "MV AGUSTA",
    "model": "BRUTALE 800",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c1358",
    "brand": "MV AGUSTA",
    "model": "F4",
    "year": "2014",
    "batteryId": "b15"
  },
  {
    "id": "c1359",
    "brand": "MV AGUSTA",
    "model": "F4",
    "year": "2015",
    "batteryId": "b15"
  },
  {
    "id": "c1360",
    "brand": "PIAGGIO",
    "model": "LIBERTY S 200",
    "year": "2007",
    "batteryId": "b16"
  },
  {
    "id": "c1361",
    "brand": "SUZUKI",
    "model": "GSX 750F",
    "year": "2006",
    "batteryId": "b16"
  },
  {
    "id": "c1362",
    "brand": "SUZUKI",
    "model": "VSTROM 650",
    "year": "2012",
    "batteryId": "b11"
  },
  {
    "id": "c1363",
    "brand": "SUZUKI",
    "model": "VSTROM 650",
    "year": "2013",
    "batteryId": "b11"
  },
  {
    "id": "c1364",
    "brand": "SUZUKI",
    "model": "VSTROM 650",
    "year": "2014",
    "batteryId": "b11"
  },
  {
    "id": "c1365",
    "brand": "SUZUKI",
    "model": "VSTROM 650",
    "year": "2015",
    "batteryId": "b11"
  },
  {
    "id": "c1366",
    "brand": "SUZUKI",
    "model": "VSTROM 650",
    "year": "2017",
    "batteryId": "b11"
  },
  {
    "id": "c1367",
    "brand": "SUZUKI",
    "model": "GSX 1250FA",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c1368",
    "brand": "SUZUKI",
    "model": "GSX 1250FA",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c1369",
    "brand": "SUZUKI",
    "model": "GSX 1250FA",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c1370",
    "brand": "SUZUKI",
    "model": "GSX S1000A",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c1371",
    "brand": "SUZUKI",
    "model": "GSX S1000A",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c1372",
    "brand": "SUZUKI",
    "model": "GSX S1000A",
    "year": "2018",
    "batteryId": "b16"
  },
  {
    "id": "c1373",
    "brand": "SUZUKI",
    "model": "GSX S1000A",
    "year": "2019",
    "batteryId": "b16"
  },
  {
    "id": "c1374",
    "brand": "SUZUKI",
    "model": "GSX S1000A",
    "year": "2020",
    "batteryId": "b16"
  },
  {
    "id": "c1375",
    "brand": "SUZUKI",
    "model": "GSX S1000A",
    "year": "2022",
    "batteryId": "b16"
  },
  {
    "id": "c1376",
    "brand": "SUZUKI",
    "model": "GSX S1000FA",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c1377",
    "brand": "SUZUKI",
    "model": "GSX S1000FA",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c1378",
    "brand": "SUZUKI",
    "model": "GSX S1000FA",
    "year": "2018",
    "batteryId": "b16"
  },
  {
    "id": "c1379",
    "brand": "SUZUKI",
    "model": "GSX S1000FA",
    "year": "2019",
    "batteryId": "b16"
  },
  {
    "id": "c1380",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675",
    "year": "2009",
    "batteryId": "b16"
  },
  {
    "id": "c1381",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c1382",
    "brand": "TRIUMPH",
    "model": "THRUXTON 900",
    "year": "2006",
    "batteryId": "b11"
  },
  {
    "id": "c1383",
    "brand": "TRIUMPH",
    "model": "THRUXTON 900",
    "year": "2007",
    "batteryId": "b11"
  },
  {
    "id": "c1384",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE",
    "year": "2007",
    "batteryId": "b11"
  },
  {
    "id": "c1385",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE",
    "year": "2009",
    "batteryId": "b11"
  },
  {
    "id": "c1386",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RA",
    "year": "2013",
    "batteryId": "b16"
  },
  {
    "id": "c1387",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RA",
    "year": "2014",
    "batteryId": "b16"
  },
  {
    "id": "c1388",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RA",
    "year": "2015",
    "batteryId": "b16"
  },
  {
    "id": "c1389",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RA",
    "year": "2016",
    "batteryId": "b16"
  },
  {
    "id": "c1390",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RA",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c1391",
    "brand": "TRIUMPH",
    "model": "TIGER XR",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c1392",
    "brand": "TRIUMPH",
    "model": "TIGER XR",
    "year": "2016",
    "batteryId": "b14"
  },
  {
    "id": "c1393",
    "brand": "TRIUMPH",
    "model": "TIGER XR",
    "year": "2017",
    "batteryId": "b14"
  },
  {
    "id": "c1394",
    "brand": "TRIUMPH",
    "model": "TIGER XR",
    "year": "2018",
    "batteryId": "b14"
  },
  {
    "id": "c1395",
    "brand": "TRIUMPH",
    "model": "STREET SCRAMBLER",
    "year": "2017",
    "batteryId": "b11"
  },
  {
    "id": "c1396",
    "brand": "TRIUMPH",
    "model": "STREET SCRAMBLER",
    "year": "2018",
    "batteryId": "b11"
  },
  {
    "id": "c1397",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2017",
    "batteryId": "b16"
  },
  {
    "id": "c1398",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2018",
    "batteryId": "b16"
  },
  {
    "id": "c1399",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2019",
    "batteryId": "b16"
  },
  {
    "id": "c1400",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2020",
    "batteryId": "b16"
  },
  {
    "id": "c1401",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2021",
    "batteryId": "b16"
  },
  {
    "id": "c1402",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2022",
    "batteryId": "b16"
  },
  {
    "id": "c1403",
    "brand": "TRIUMPH",
    "model": "STREET TRIPLE RS",
    "year": "2023",
    "batteryId": "b16"
  },
  {
    "id": "c1404",
    "brand": "TRIUMPH",
    "model": "BONNEV T100 SE",
    "year": "2016",
    "batteryId": "b11"
  },
  {
    "id": "c1405",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XRT",
    "year": "2018",
    "batteryId": "b14"
  },
  {
    "id": "c1406",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XRT",
    "year": "2019",
    "batteryId": "b14"
  },
  {
    "id": "c1407",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XRT",
    "year": "2020",
    "batteryId": "b14"
  },
  {
    "id": "c1408",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XRX",
    "year": "2015",
    "batteryId": "b14"
  },
  {
    "id": "c1409",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XRX",
    "year": "2018",
    "batteryId": "b14"
  },
  {
    "id": "c1410",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XRX",
    "year": "2019",
    "batteryId": "b14"
  },
  {
    "id": "c1411",
    "brand": "YAMAHA",
    "model": "VMAX",
    "year": "2009",
    "batteryId": "b18"
  },
  {
    "id": "c1412",
    "brand": "YAMAHA",
    "model": "YZF R1",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c1413",
    "brand": "YAMAHA",
    "model": "WR 250 R",
    "year": "2010",
    "batteryId": "b19"
  },
  {
    "id": "c1414",
    "brand": "YAMAHA",
    "model": "FZ8",
    "year": "2011",
    "batteryId": "b17"
  },
  {
    "id": "c1415",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1416",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1417",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2020",
    "batteryId": "b17"
  },
  {
    "id": "c1418",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2021",
    "batteryId": "b17"
  },
  {
    "id": "c1419",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2022",
    "batteryId": "b17"
  },
  {
    "id": "c1420",
    "brand": "YAMAHA",
    "model": "MT09 TRACER",
    "year": "2023",
    "batteryId": "b17"
  },
  {
    "id": "c1421",
    "brand": "YAMAHA",
    "model": "XJ6 N ABS",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c1422",
    "brand": "YAMAHA",
    "model": "XJ6 N ABS",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c1423",
    "brand": "YAMAHA",
    "model": "XJ6 N ABS",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1424",
    "brand": "YAMAHA",
    "model": "XJ6 N ABS",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c1425",
    "brand": "YAMAHA",
    "model": "XJ6 N ABS",
    "year": "2017",
    "batteryId": "b8"
  },
  {
    "id": "c1426",
    "brand": "YAMAHA",
    "model": "XJ6 N ABS",
    "year": "2018",
    "batteryId": "b8"
  },
  {
    "id": "c1427",
    "brand": "YAMAHA",
    "model": "XJ6 F ABS",
    "year": "2013",
    "batteryId": "b8"
  },
  {
    "id": "c1428",
    "brand": "YAMAHA",
    "model": "XJ6 F ABS",
    "year": "2014",
    "batteryId": "b8"
  },
  {
    "id": "c1429",
    "brand": "YAMAHA",
    "model": "XJ6 F ABS",
    "year": "2015",
    "batteryId": "b8"
  },
  {
    "id": "c1430",
    "brand": "YAMAHA",
    "model": "XJ6 F ABS",
    "year": "2016",
    "batteryId": "b8"
  },
  {
    "id": "c1431",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2014",
    "batteryId": "b17"
  },
  {
    "id": "c1432",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2015",
    "batteryId": "b17"
  },
  {
    "id": "c1433",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2016",
    "batteryId": "b17"
  },
  {
    "id": "c1434",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2017",
    "batteryId": "b17"
  },
  {
    "id": "c1435",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2018",
    "batteryId": "b17"
  },
  {
    "id": "c1436",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2019",
    "batteryId": "b17"
  },
  {
    "id": "c1437",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2020",
    "batteryId": "b17"
  },
  {
    "id": "c1438",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2021",
    "batteryId": "b17"
  },
  {
    "id": "c1439",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2022",
    "batteryId": "b17"
  },
  {
    "id": "c1440",
    "brand": "YAMAHA",
    "model": "MT09 ABS",
    "year": "2023",
    "batteryId": "b17"
  },
  {
    "id": "c1441",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE",
    "year": "2011",
    "batteryId": "b18"
  },
  {
    "id": "c1442",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE D",
    "year": "2014",
    "batteryId": "b18"
  },
  {
    "id": "c1443",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE D",
    "year": "2015",
    "batteryId": "b18"
  },
  {
    "id": "c1444",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE D",
    "year": "2016",
    "batteryId": "b18"
  },
  {
    "id": "c1445",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE D",
    "year": "2018",
    "batteryId": "b18"
  },
  {
    "id": "c1446",
    "brand": "YAMAHA",
    "model": "XT1200Z STENERE D",
    "year": "2019",
    "batteryId": "b18"
  },
  {
    "id": "c1447",
    "brand": "YAMAHA",
    "model": "MOTO YZF-R1 D",
    "year": "2004",
    "batteryId": "b17"
  },
  {
    "id": "c1448",
    "brand": "YAMAHA",
    "model": "FZ6 FAZER S HG",
    "year": "2008",
    "batteryId": "b8"
  },
  {
    "id": "c1449",
    "brand": "YAMAHA",
    "model": "FZ6 FAZER S HG",
    "year": "2009",
    "batteryId": "b8"
  },
  {
    "id": "c1450",
    "brand": "SUZUKI",
    "model": "GN 250 INTRUDER",
    "year": "",
    "batteryId": "b1"
  },
  {
    "id": "c1451",
    "brand": "SUZUKI",
    "model": "GS 500",
    "year": "",
    "batteryId": "b1"
  },
  {
    "id": "c1452",
    "brand": "YAMAHA",
    "model": "XV 250 VIRAGO",
    "year": "",
    "batteryId": "b1"
  },
  {
    "id": "c1453",
    "brand": "BMW",
    "model": "G 650 GS",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1454",
    "brand": "HONDA",
    "model": "CB 400",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1455",
    "brand": "HONDA",
    "model": "CB 450",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1456",
    "brand": "HONDA",
    "model": "CBR 450",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1457",
    "brand": "INDIAN",
    "model": "INDIAN SCOUT 1200",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1458",
    "brand": "KAWASAKI",
    "model": "EN 500 C VULCAN LTD",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1459",
    "brand": "YAMAHA",
    "model": "XV 535 S VIRAGO",
    "year": "",
    "batteryId": "b2"
  },
  {
    "id": "c1460",
    "brand": "HONDA",
    "model": "CB 125",
    "year": "TODOS OS ANOS",
    "batteryId": "b4"
  },
  {
    "id": "c1461",
    "brand": "HONDA",
    "model": "CBX 150 AERO",
    "year": "1988-1993",
    "batteryId": "b4"
  },
  {
    "id": "c1462",
    "brand": "HONDA",
    "model": "CBX 200 STRADA",
    "year": "1993-2003",
    "batteryId": "b4"
  },
  {
    "id": "c1463",
    "brand": "HONDA",
    "model": "NX 150",
    "year": "1989-1994",
    "batteryId": "b4"
  },
  {
    "id": "c1464",
    "brand": "HONDA",
    "model": "NX 200",
    "year": "1993-2001",
    "batteryId": "b4"
  },
  {
    "id": "c1465",
    "brand": "HONDA",
    "model": "NX 350 SAHARA",
    "year": "1990-1999",
    "batteryId": "b4"
  },
  {
    "id": "c1466",
    "brand": "HONDA",
    "model": "XR 200",
    "year": "2001-2003",
    "batteryId": "b4"
  },
  {
    "id": "c1467",
    "brand": "HAOJUE",
    "model": "HJ125",
    "year": "TODOS OS ANOS",
    "batteryId": "b4"
  },
  {
    "id": "c1468",
    "brand": "YAMAHA",
    "model": "NEO AT 115",
    "year": "2004-2013",
    "batteryId": "b4"
  },
  {
    "id": "c1469",
    "brand": "YAMAHA",
    "model": "TDM 225",
    "year": "1997-2006",
    "batteryId": "b4"
  },
  {
    "id": "c1470",
    "brand": "YAMAHA",
    "model": "XT 225",
    "year": "1993-2006",
    "batteryId": "b4"
  },
  {
    "id": "c1471",
    "brand": "YAMAHA",
    "model": "TTR 225",
    "year": "1999-2005",
    "batteryId": "b4"
  },
  {
    "id": "c1472",
    "brand": "YAMAHA",
    "model": "DT 200",
    "year": "1991-1997",
    "batteryId": "b4"
  },
  {
    "id": "c1473",
    "brand": "YAMAHA",
    "model": "DT 200R",
    "year": "1994-2000",
    "batteryId": "b4"
  },
  {
    "id": "c1474",
    "brand": "SUZUKI",
    "model": "DL 650 V-STROM",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1475",
    "brand": "SUZUKI",
    "model": "DL 650 A V-STROM ABS",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1476",
    "brand": "SUZUKI",
    "model": "VL 800 INTRUDER VOLUSIA",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1477",
    "brand": "SUZUKI",
    "model": "GSX 1300 BK B-KING",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1478",
    "brand": "SUZUKI",
    "model": "GSX 1300 R HAYABUSA",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1479",
    "brand": "SUZUKI",
    "model": "M800 BOULEVARD",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1480",
    "brand": "SUZUKI",
    "model": "HAYABUSA GSX 1300",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1481",
    "brand": "SUZUKI",
    "model": "V-STROM 650",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1482",
    "brand": "HONDA",
    "model": "CBR 1100 XX",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1483",
    "brand": "KAWASAKI",
    "model": "ER-6F ABS EX650D",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1484",
    "brand": "KAWASAKI",
    "model": "ZX-7R NINJA ZX750P",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1485",
    "brand": "KAWASAKI",
    "model": "VN 800 B VULCAN CLASSIC",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1486",
    "brand": "KAWASAKI",
    "model": "ZX-9R NINJA ZX900B",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1487",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100 865CC EFI",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1488",
    "brand": "TRIUMPH",
    "model": "SCRAMBLER 865CC EFI",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1489",
    "brand": "TRIUMPH",
    "model": "THRUXTON 900 865CC",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1490",
    "brand": "TRIUMPH",
    "model": "SPEED TRIPLE 1050",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1491",
    "brand": "TRIUMPH",
    "model": "TIGER 1050 EFI ABS",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1492",
    "brand": "HARLEY DAVIDSON",
    "model": "SPORTSTER 883",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1493",
    "brand": "HARLEY DAVIDSON",
    "model": "SPORTSTER 1200",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1494",
    "brand": "BMW",
    "model": "F 800 ST",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1495",
    "brand": "BMW",
    "model": "F 800 GS",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1496",
    "brand": "BMW",
    "model": "F 650 GS",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1497",
    "brand": "BMW",
    "model": "F 750 GS",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1498",
    "brand": "BMW",
    "model": "KW 1300 R",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1499",
    "brand": "BMW",
    "model": "KW 1200 R",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1500",
    "brand": "BMW",
    "model": "R 1200 S",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1501",
    "brand": "BMW",
    "model": "R 1200 R",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1502",
    "brand": "YAMAHA",
    "model": "FACTOR",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1503",
    "brand": "YAMAHA",
    "model": "T115 CRYPTON K",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1504",
    "brand": "YAMAHA",
    "model": "T115 CRYPTON ED",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1505",
    "brand": "YAMAHA",
    "model": "RD 125",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1506",
    "brand": "YAMAHA",
    "model": "RDZ 125",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1507",
    "brand": "YAMAHA",
    "model": "RD 350",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1508",
    "brand": "YAMAHA",
    "model": "XTZ 125",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1509",
    "brand": "YAMAHA",
    "model": "YBR 125",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1510",
    "brand": "HONDA",
    "model": "CG 125 ES",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1511",
    "brand": "HONDA",
    "model": "CG 125 ESD",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1512",
    "brand": "HONDA",
    "model": "CG 150 START",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1513",
    "brand": "HONDA",
    "model": "CG 150 TITAN ES",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1514",
    "brand": "HONDA",
    "model": "CG 150 TITAN ESD",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1515",
    "brand": "HONDA",
    "model": "CG 150 TITAN MIX",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1516",
    "brand": "HONDA",
    "model": "NXR 150 BROS ESD",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1517",
    "brand": "HONDA",
    "model": "NXR 150 BROS MIX",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1518",
    "brand": "SUZUKI",
    "model": "AN125 BURGMAN",
    "year": "",
    "batteryId": "b22"
  },
  {
    "id": "c1519",
    "brand": "SUZUKI",
    "model": "VZ 400",
    "year": "",
    "batteryId": "b22"
  },
  {
    "id": "c1520",
    "brand": "HONDA",
    "model": "CBX 250 TWISTER",
    "year": "",
    "batteryId": "b23"
  },
  {
    "id": "c1521",
    "brand": "HONDA",
    "model": "CB 300",
    "year": "",
    "batteryId": "b23"
  },
  {
    "id": "c1522",
    "brand": "HONDA",
    "model": "LEAD SCOOTER 100",
    "year": "",
    "batteryId": "b23"
  },
  {
    "id": "c1523",
    "brand": "HONDA",
    "model": "NX4 FALCON",
    "year": "",
    "batteryId": "b23"
  },
  {
    "id": "c1524",
    "brand": "HONDA",
    "model": "XR 250 TORNADO",
    "year": "",
    "batteryId": "b23"
  },
  {
    "id": "c1525",
    "brand": "HONDA",
    "model": "CB 500",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1526",
    "brand": "HONDA",
    "model": "VT 600 SHADOW",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1527",
    "brand": "HONDA",
    "model": "CB 600",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1528",
    "brand": "HONDA",
    "model": "CBR 900 RR",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1529",
    "brand": "SUZUKI",
    "model": "GSX-R 750",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1530",
    "brand": "SUZUKI",
    "model": "RF 900",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1531",
    "brand": "DAFRA",
    "model": "KANSAS 150",
    "year": "",
    "batteryId": "b24"
  },
  {
    "id": "c1532",
    "brand": "HONDA",
    "model": "BIZ 100 ES",
    "year": "",
    "batteryId": "b25"
  },
  {
    "id": "c1533",
    "brand": "HONDA",
    "model": "BIZ 125 ES",
    "year": "",
    "batteryId": "b25"
  },
  {
    "id": "c1534",
    "brand": "HONDA",
    "model": "CG 125 KS",
    "year": "",
    "batteryId": "b25"
  },
  {
    "id": "c1535",
    "brand": "HONDA",
    "model": "NXR 125CC BROS KS",
    "year": "",
    "batteryId": "b25"
  },
  {
    "id": "c1536",
    "brand": "HONDA",
    "model": "CBR 250",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1537",
    "brand": "HONDA",
    "model": "PCX 150",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1538",
    "brand": "HONDA",
    "model": "XRE 300",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1539",
    "brand": "SUZUKI",
    "model": "AH 100",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1540",
    "brand": "SUZUKI",
    "model": "DR-Z250",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1541",
    "brand": "YAMAHA",
    "model": "FAZER YS 250",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1542",
    "brand": "YAMAHA",
    "model": "FAZER YS 250 BLUEFLEX",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1543",
    "brand": "YAMAHA",
    "model": "LANDER XTZ 250",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1544",
    "brand": "YAMAHA",
    "model": "XT 225",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1545",
    "brand": "HONDA",
    "model": "CRF250R",
    "year": "2018-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1546",
    "brand": "HONDA",
    "model": "CRF250RX",
    "year": "2019-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1547",
    "brand": "HONDA",
    "model": "CRF450R",
    "year": "2018-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1548",
    "brand": "HONDA",
    "model": "CRF450RX",
    "year": "2018-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1549",
    "brand": "HONDA",
    "model": "CBR1000RR-R SP",
    "year": "2021",
    "batteryId": "b43"
  },
  {
    "id": "c1550",
    "brand": "KAWASAKI",
    "model": "KX450F",
    "year": "2019-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1551",
    "brand": "YAMAHA",
    "model": "YZ250F",
    "year": "2019-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1552",
    "brand": "YAMAHA",
    "model": "YZ250FX",
    "year": "2020-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1553",
    "brand": "YAMAHA",
    "model": "YZ450F",
    "year": "2018-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1554",
    "brand": "YAMAHA",
    "model": "YZ450FX",
    "year": "2019-2021",
    "batteryId": "b43"
  },
  {
    "id": "c1555",
    "brand": "HUSQVARNA",
    "model": "FC250",
    "year": "2016-2018",
    "batteryId": "b45"
  },
  {
    "id": "c1556",
    "brand": "HUSQVARNA",
    "model": "FC350",
    "year": "2016-2018",
    "batteryId": "b45"
  },
  {
    "id": "c1557",
    "brand": "HUSQVARNA",
    "model": "FC450",
    "year": "2016-2018",
    "batteryId": "b45"
  },
  {
    "id": "c1558",
    "brand": "KTM",
    "model": "250 SXF",
    "year": "2016-2017",
    "batteryId": "b45"
  },
  {
    "id": "c1559",
    "brand": "KTM",
    "model": "250 SXF FACTORY",
    "year": "2015-2017",
    "batteryId": "b45"
  },
  {
    "id": "c1560",
    "brand": "KTM",
    "model": "350 SXF",
    "year": "2015-2019",
    "batteryId": "b45"
  },
  {
    "id": "c1561",
    "brand": "KTM",
    "model": "350 SXF FACTORY",
    "year": "2015",
    "batteryId": "b45"
  },
  {
    "id": "c1562",
    "brand": "KTM",
    "model": "450 SXF",
    "year": "2016-2017",
    "batteryId": "b45"
  },
  {
    "id": "c1563",
    "brand": "KTM",
    "model": "450 SXF FACTORY",
    "year": "2016-2017",
    "batteryId": "b45"
  },
  {
    "id": "c1564",
    "brand": "BMW",
    "model": "K1100LT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1565",
    "brand": "BMW",
    "model": "R1100GS",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1566",
    "brand": "BMW",
    "model": "R1100R",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1567",
    "brand": "BMW",
    "model": "R1100RS",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1568",
    "brand": "BMW",
    "model": "R1100RT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1569",
    "brand": "BMW",
    "model": "R1100S (ABS)",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1570",
    "brand": "BMW",
    "model": "R1150GS",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1571",
    "brand": "BMW",
    "model": "R1150R",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1572",
    "brand": "BMW",
    "model": "R1150RS",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1573",
    "brand": "BMW",
    "model": "R1150RT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1574",
    "brand": "BMW",
    "model": "K1200LT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1575",
    "brand": "BMW",
    "model": "K1200GT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1576",
    "brand": "BMW",
    "model": "K1200RS",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1577",
    "brand": "BMW",
    "model": "K1200S",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1578",
    "brand": "BMW",
    "model": "R1200RT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1579",
    "brand": "BMW",
    "model": "R1200C",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1580",
    "brand": "BMW",
    "model": "K1300GT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1581",
    "brand": "BMW",
    "model": "K1600GT",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1582",
    "brand": "BMW",
    "model": "K1600GTL",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1583",
    "brand": "HONDA",
    "model": "GOLDWING",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1584",
    "brand": "BMW",
    "model": "R1150",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1585",
    "brand": "TRIUMPH",
    "model": "TIGER 1215 EXPLORER XC",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1586",
    "brand": "TRIUMPH",
    "model": "TIGER 1200 (ATÉ 2016)",
    "year": "",
    "batteryId": "b3"
  },
  {
    "id": "c1587",
    "brand": "HONDA",
    "model": "CB 125 TODOS OS ANOS",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1588",
    "brand": "HONDA",
    "model": "CBX 150 AERO 1988-1993",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1589",
    "brand": "HONDA",
    "model": "CBX 200 STRADA 1993-2003",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1590",
    "brand": "HONDA",
    "model": "NX 150 1989-1994",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1591",
    "brand": "HONDA",
    "model": "NX 200 1993-2001",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1592",
    "brand": "HONDA",
    "model": "NX 350 SAHARA 1990-1999",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1593",
    "brand": "HONDA",
    "model": "XR 200 2001-2003",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1594",
    "brand": "HONDA",
    "model": "XR 200 R",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1595",
    "brand": "HAOJUE",
    "model": "HJ125 TODOS OS ANOS",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1596",
    "brand": "YAMAHA",
    "model": "NEO AT 115 2004-2013",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1597",
    "brand": "YAMAHA",
    "model": "TDM 225 1997-2006",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1598",
    "brand": "YAMAHA",
    "model": "XT 225 1993-2006",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1599",
    "brand": "YAMAHA",
    "model": "TTR 225 1999-2005",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1600",
    "brand": "YAMAHA",
    "model": "DT 200 1991-1997",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1601",
    "brand": "YAMAHA",
    "model": "DT 200R 1994-2000",
    "year": "",
    "batteryId": "b4"
  },
  {
    "id": "c1602",
    "brand": "DUCATI",
    "model": "1299 SUPERBIKE PANIGALE S",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1603",
    "brand": "TRIUMPH",
    "model": "DAYTONA 675R",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1604",
    "brand": "KAWASAKI",
    "model": "KLX400R",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1605",
    "brand": "KAWASAKI",
    "model": "KLX400SR",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1606",
    "brand": "YAMAHA",
    "model": "TTR250",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1607",
    "brand": "SUZUKI",
    "model": "DR-Z400",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1608",
    "brand": "SUZUKI",
    "model": "DR-Z400S",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1609",
    "brand": "SUZUKI",
    "model": "DR-Z400SM",
    "year": "",
    "batteryId": "b5"
  },
  {
    "id": "c1610",
    "brand": "DUCATI",
    "model": "796 MONSTER",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1611",
    "brand": "DUCATI",
    "model": "821 HYPERMOTARD",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1612",
    "brand": "DUCATI",
    "model": "821 HYPERMOTARD SP",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1613",
    "brand": "DUCATI",
    "model": "DIAVEL 1200S",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1614",
    "brand": "KAWASAKI",
    "model": "ZX-10R NINJA ZX1000F",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1615",
    "brand": "YAMAHA",
    "model": "FZ6 FAZER SHG HALF FAIRED",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1616",
    "brand": "YAMAHA",
    "model": "XJ6-F DIVERSION FULLY FAIRED",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1617",
    "brand": "YAMAHA",
    "model": "XVS 650 A DRAGSTAR CLASSIC",
    "year": "",
    "batteryId": "b8"
  },
  {
    "id": "c1618",
    "brand": "HARLEY-DAVIDSON",
    "model": "SOFTAIL",
    "year": "",
    "batteryId": "b14"
  },
  {
    "id": "c1619",
    "brand": "HARLEY-DAVIDSON",
    "model": "V-ROAD",
    "year": "",
    "batteryId": "b14"
  },
  {
    "id": "c1620",
    "brand": "HARLEY-DAVIDSON",
    "model": "FAT BOY",
    "year": "",
    "batteryId": "b14"
  },
  {
    "id": "c1621",
    "brand": "HARLEY-DAVIDSON",
    "model": "DYNA",
    "year": "",
    "batteryId": "b14"
  },
  {
    "id": "c1622",
    "brand": "HARLEY-DAVIDSON",
    "model": "TOURING",
    "year": "",
    "batteryId": "b15"
  },
  {
    "id": "c1623",
    "brand": "HONDA",
    "model": "CTX 700",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1624",
    "brand": "HONDA",
    "model": "DN 01",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1625",
    "brand": "HONDA",
    "model": "NC 700 S",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1626",
    "brand": "HONDA",
    "model": "NC 700 X",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1627",
    "brand": "HONDA",
    "model": "NT 700 V DEAUVILLE",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1628",
    "brand": "HONDA",
    "model": "VTR 1000 F",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1629",
    "brand": "HONDA",
    "model": "VFR 1200 F",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1630",
    "brand": "HONDA",
    "model": "CB 1300 SUPER FOUR",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1631",
    "brand": "KTM",
    "model": "950 ADVENTURE",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1632",
    "brand": "KTM",
    "model": "990 ADVENTURE",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1633",
    "brand": "KTM",
    "model": "990 SUPERDUKE",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1634",
    "brand": "TRIUMPH",
    "model": "1200 (2018)",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1635",
    "brand": "SUZUKI",
    "model": "SVF 650 GLADIUS",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1636",
    "brand": "SUZUKI",
    "model": "SV 650 NAKED",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1637",
    "brand": "SUZUKI",
    "model": "GSX-R 1000",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1638",
    "brand": "SUZUKI",
    "model": "GSF 1250 BANDIT",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1639",
    "brand": "BENELLI",
    "model": "TNT 1130 TITANIUM",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1640",
    "brand": "YAMAHA",
    "model": "XV 950",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1641",
    "brand": "YAMAHA",
    "model": "XT 1200 Z SUPER TENERÉ",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1642",
    "brand": "BMW",
    "model": "R 1200 GS",
    "year": "",
    "batteryId": "b18"
  },
  {
    "id": "c1643",
    "brand": "HONDA",
    "model": "CBX 750 F",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1644",
    "brand": "HONDA",
    "model": "CBR 1000F",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1645",
    "brand": "KAWASAKI",
    "model": "VULCAN VN 750",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1646",
    "brand": "BMW",
    "model": "F 800 GS",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1647",
    "brand": "TRIUMPH",
    "model": "1050 SPEED TRIPLE",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1648",
    "brand": "INDIAN",
    "model": "SCOUT 999",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1649",
    "brand": "INDIAN",
    "model": "SCOUT 1133",
    "year": "",
    "batteryId": "b12"
  },
  {
    "id": "c1650",
    "brand": "KAWASAKI",
    "model": "ER-6F (ABS)",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1651",
    "brand": "KAWASAKI",
    "model": "ZX-7R NINJA",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1652",
    "brand": "KAWASAKI",
    "model": "ZX-9R NINJA",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1653",
    "brand": "HARLEY-DAVIDSON",
    "model": "SPORTSTER 883",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1654",
    "brand": "HARLEY-DAVIDSON",
    "model": "SPORTSTER 1200",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1655",
    "brand": "TRIUMPH",
    "model": "BONNEVILLE T100 865CC",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1656",
    "brand": "TRIUMPH",
    "model": "SCRAMBLER 865CC",
    "year": "",
    "batteryId": "b11"
  },
  {
    "id": "c1657",
    "brand": "SUZUKI",
    "model": "VL 1500 INTRUDER",
    "year": "",
    "batteryId": "b13"
  },
  {
    "id": "c1658",
    "brand": "TRIUMPH",
    "model": "TIGER 800 XC",
    "year": "",
    "batteryId": "b13"
  },
  {
    "id": "c1659",
    "brand": "HONDA",
    "model": "CB 500 F (NO ABS)",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1660",
    "brand": "HONDA",
    "model": "CB 600 F HORNET",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1661",
    "brand": "HONDA",
    "model": "CBR 600 RR",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1662",
    "brand": "HONDA",
    "model": "CB 900 F HORNET",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1663",
    "brand": "HONDA",
    "model": "CB 1000 R",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1664",
    "brand": "HONDA",
    "model": "CBR 1000 RA",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1665",
    "brand": "BMW",
    "model": "S 1000 RR",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1666",
    "brand": "KAWASAKI",
    "model": "NINJA H2",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1667",
    "brand": "KAWASAKI",
    "model": "ZX-10R NINJA (ABS)",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1668",
    "brand": "YAMAHA",
    "model": "MT-07",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1669",
    "brand": "YAMAHA",
    "model": "MT-09",
    "year": "",
    "batteryId": "b17"
  },
  {
    "id": "c1670",
    "brand": "HONDA",
    "model": "PCX125",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1671",
    "brand": "HONDA",
    "model": "CRF 230F",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1672",
    "brand": "HONDA",
    "model": "CRF250X",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1673",
    "brand": "HONDA",
    "model": "CRF450X",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1674",
    "brand": "HONDA",
    "model": "CBR 1000 RR FIREBLADE",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1675",
    "brand": "YAMAHA",
    "model": "WR 250",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1676",
    "brand": "YAMAHA",
    "model": "WR 450 F",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1677",
    "brand": "YAMAHA",
    "model": "YFZ450",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1678",
    "brand": "YAMAHA",
    "model": "TT-R 230",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1679",
    "brand": "KAWASAKI",
    "model": "KLX 450 RA",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1680",
    "brand": "KAWASAKI",
    "model": "ZX-10R NINJA (ZX1000J)",
    "year": "",
    "batteryId": "b19"
  },
  {
    "id": "c1681",
    "brand": "HONDA",
    "model": "CB 500 TWIN 499CC",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1682",
    "brand": "HONDA",
    "model": "CBR 600",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1683",
    "brand": "HONDA",
    "model": "VT 600 C SHADOW VLX",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1684",
    "brand": "HONDA",
    "model": "SHADOW 750",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1685",
    "brand": "HONDA",
    "model": "CBR 900 RR FIREBLADE",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1686",
    "brand": "HONDA",
    "model": "NC 700 X",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1687",
    "brand": "HONDA",
    "model": "AFRICA TWIN CRF 1000",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1688",
    "brand": "YAMAHA",
    "model": "XT 1200 Z SUPER TENERE",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1689",
    "brand": "SUZUKI",
    "model": "AS BANDIT 650",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1690",
    "brand": "SUZUKI",
    "model": "HAYABUSA 1300",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1691",
    "brand": "SUZUKI",
    "model": "GSX-R 750",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1692",
    "brand": "SUZUKI",
    "model": "GSX-R 1000",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1693",
    "brand": "SUZUKI",
    "model": "RF 900",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1694",
    "brand": "SUZUKI",
    "model": "SV650S",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1695",
    "brand": "KAWASAKI",
    "model": "NINJA 250 R",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1696",
    "brand": "KAWASAKI",
    "model": "NINJA 300 R",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1697",
    "brand": "KAWASAKI",
    "model": "ZX-6R",
    "year": "",
    "batteryId": "b16"
  },
  {
    "id": "c1698",
    "brand": "YAMAHA",
    "model": "MT 03 660CC",
    "year": "",
    "batteryId": "b9"
  },
  {
    "id": "c1699",
    "brand": "YAMAHA",
    "model": "XT 660 R",
    "year": "",
    "batteryId": "b9"
  },
  {
    "id": "c1700",
    "brand": "YAMAHA",
    "model": "XT 660 X SUPERMOTO",
    "year": "",
    "batteryId": "b9"
  },
  {
    "id": "c1701",
    "brand": "YAMAHA",
    "model": "XT 660 Z TENERE",
    "year": "",
    "batteryId": "b9"
  },
  {
    "id": "c1702",
    "brand": "HONDA",
    "model": "CG 125 ES/ESD",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1703",
    "brand": "HONDA",
    "model": "CG 150 TITAN ES/ESD",
    "year": "",
    "batteryId": "b21"
  },
  {
    "id": "c1704",
    "brand": "YAMAHA",
    "model": "RD/RDZ 125",
    "year": "",
    "batteryId": "b20"
  },
  {
    "id": "c1705",
    "brand": "YAMAHA",
    "model": "FAZER YS 250 / BLUEFLEX",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1706",
    "brand": "DAFRA",
    "model": "KANSAS 150",
    "year": "",
    "batteryId": "b26"
  },
  {
    "id": "c1707",
    "brand": "SUZUKI",
    "model": "GSX-R 750",
    "year": "",
    "batteryId": "b22"
  },
  {
    "id": "c1708",
    "brand": "SUZUKI",
    "model": "RF 900",
    "year": "",
    "batteryId": "b22"
  },
  {
    "id": "c1709",
    "brand": "HUSQVARNA",
    "model": "FC250 2016-2018",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1710",
    "brand": "HUSQVARNA",
    "model": "FC350 2016-2018",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1711",
    "brand": "HUSQVARNA",
    "model": "FC450 2016-2018",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1712",
    "brand": "KTM",
    "model": "250 SXF 2016-2017",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1713",
    "brand": "KTM",
    "model": "250 SXF FACTORY 2015-2017",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1714",
    "brand": "KTM",
    "model": "350 SXF 2015-2019",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1715",
    "brand": "KTM",
    "model": "350 SXF FACTORY 2015",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1716",
    "brand": "KTM",
    "model": "450 SXF 2016-2017",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1717",
    "brand": "KTM",
    "model": "450 SXF FACTORY 2016-2017",
    "year": "",
    "batteryId": "b45"
  },
  {
    "id": "c1718",
    "brand": "HONDA",
    "model": "CRF250R 2018-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1719",
    "brand": "HONDA",
    "model": "CRF250RX 2019-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1720",
    "brand": "HONDA",
    "model": "CRF450R 2018-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1721",
    "brand": "HONDA",
    "model": "CRF450RX 2018-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1722",
    "brand": "HONDA",
    "model": "CBR1000RR-R SP 2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1723",
    "brand": "KAWASAKI",
    "model": "KX450F 2019-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1724",
    "brand": "YAMAHA",
    "model": "YZ250F 2019-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1725",
    "brand": "YAMAHA",
    "model": "YZ250FX 2020-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1726",
    "brand": "YAMAHA",
    "model": "YZ450F 2018-2021",
    "year": "",
    "batteryId": "b43"
  },
  {
    "id": "c1727",
    "brand": "YAMAHA",
    "model": "YZ450FX 2019-2021",
    "year": "",
    "batteryId": "b43"
  }
],
  dealers: [],
};

/* ─── CSS ───────────────────────────────────────────────────────────── */
const APP_CSS = `@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;700;900&family=Barlow:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --y:   #F5C200;
    --y2:  #FFD400;
    --yd:  #C49800;
    --yg:  rgba(245,194,0,0.15);
    --blk: #0d0d0d;
    --s1:  #161616;
    --s2:  #202020;
    --s3:  #2a2a2a;
    --bd:  rgba(255,255,255,0.08);
    --by:  rgba(245,194,0,0.22);
    --txt: #f0f0f0;
    --mut: #888;
    --dim: #444;
    --grn: #22c55e;
    --r:   10px;
    --fd:  'Barlow Condensed', sans-serif;
    --fb:  'Barlow', sans-serif;
  }

  html, body { height: 100%; width: 100%; margin: 0; padding: 0; }
  #root { width: 100%; min-height: 100%; display: flex; flex-direction: column; }
  .app-wrap { width: 100%; height: 100vh; display: flex; flex-direction: column; position: relative; overflow: hidden; }
  /* SearchView wrapper */
  .sv-wrap { width: 100%; flex: 1; display: flex; flex-direction: column; position: relative; }

  /* ─── SEARCH (unified) ─────────────────────────────────── */
  .sv-hero {
    position: relative; z-index: 2;
    display: flex; flex-direction: column; align-items: center;
    justify-content: center;
    min-height: calc(100vh - 58px);
    padding: 40px 20px 60px;
    text-align: center;
  }
  .sv-input-wrap {
    width: 100%; max-width: 520px; position: relative;
    background: var(--s2); border: 1.5px solid var(--bd);
    border-radius: 14px; transition: border-color .18s, box-shadow .18s;
    display: flex; align-items: center;
  }
  .sv-input-wrap:focus-within {
    border-color: var(--y); box-shadow: 0 0 0 3px rgba(245,194,0,.12);
  }
  .sv-input {
    width: 100%; background: transparent; border: none; outline: none;
    color: var(--txt); font-family: var(--fb); font-size: 15px;
    padding: 14px 44px 14px 44px; line-height: 1.2;
  }
  .sv-input::placeholder { color: var(--dim); }
  .sv-dropdown {
    position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 100;
    background: var(--s2); border: 1px solid var(--bd); border-radius: 14px;
    box-shadow: 0 16px 48px rgba(0,0,0,.7); max-height: 380px; overflow-y: auto;
  }
  .sv-drop-hdr {
    padding: 8px 14px 4px; font-size: 9px; font-weight: 800; letter-spacing: 2px;
    text-transform: uppercase; color: var(--dim);
  }
  .sv-drop-item {
    padding: 9px 14px; font-size: 13px; color: var(--txt); cursor: pointer;
    transition: background .1s; display: flex; align-items: center; gap: 6px;
  }
  .sv-drop-item:hover { background: rgba(245,194,0,.07); }
  .sv-drop-sep { height: 1px; background: var(--bd); margin: 4px 0; }
  .hist-pill {
    padding: 5px 14px; border-radius: 20px; border: 1px solid var(--bd);
    background: transparent; color: var(--mut); font-size: 12px; cursor: pointer;
    font-family: var(--fb); transition: all .15s;
  }
  .hist-pill:hover { border-color: var(--y); color: var(--y); }
  .sv-result {
    width: 100%; max-width: 560px; margin: 0 auto;
    padding: clamp(48px,8vh,90px) 20px 40px; display: flex; flex-direction: column; align-items: center; gap: 14px;
    min-height: calc(100vh - 58px);
  }
  .res2-card {
    width: 100%; background: var(--s1); border: 1px solid rgba(245,194,0,.18);
    border-radius: 18px; padding: 20px; display: flex; gap: 18px; align-items: center;
    position: relative; overflow: hidden;
    animation: res2-pop .42s cubic-bezier(.22,1,.36,1) both;
  }
  @keyframes res2-pop {
    0%   { opacity:0; transform: scale(.96) translateY(14px); }
    100% { opacity:1; transform: scale(1)   translateY(0); }
  }
  .res2-card.res2-matched {
    animation: res2-pop .42s cubic-bezier(.22,1,.36,1) both, match-border 1s ease both;
  }
  .res2-flash-overlay {
    position: absolute; inset: 0; pointer-events: none; border-radius: 18px; z-index: 5;
    animation: match-flash 1s ease-out both;
  }
  .res2-scan-line {
    position: absolute; left: 0; right: 0; height: 2px; pointer-events: none; z-index: 20;
    background: linear-gradient(90deg, transparent, rgba(245,194,0,0.9) 40%, rgba(255,255,255,0.7) 50%, rgba(245,194,0,0.9) 60%, transparent);
    animation: scan-line 0.65s ease-out 0.1s both;
  }
  .res2-blob {
    position: absolute; width: 180px; height: 180px; border-radius: 50%;
    background: radial-gradient(circle, rgba(245,194,0,.12) 0%, transparent 70%);
    top: -40px; right: -40px; pointer-events: none;
  }
  .res2-info { flex: 1; min-width: 0; position: relative; z-index: 1; }
  .res2-desc { font-size: 12px; color: var(--mut); margin-top: 4px; line-height: 1.4; }
  .res2-specs { display: flex; gap: 16px; margin-top: 12px; flex-wrap: wrap; }
  .res2-spec { display: flex; flex-direction: column; gap: 2px; }
  .res2-spec-val { font-family: var(--fd); font-size: 20px; font-weight: 900; color: var(--txt); line-height: 1; }
  .res2-spec-lbl { font-size: 9px; font-weight: 700; letter-spacing: 1.5px; color: var(--dim); text-transform: uppercase; }
  .res-cta {
    padding: 11px 22px; border-radius: 10px; border: none; cursor: pointer;
    font-family: var(--fb); font-size: 13px; font-weight: 700;
    background: var(--y); color: #000; transition: all .15s;
  }
  .res-cta:hover { transform: translateY(-1px); box-shadow: 0 4px 16px rgba(245,194,0,.3); }

  /* header is fixed/out-of-flow — sv-home takes full viewport */
  .sv-home { height: 100dvh; overflow: hidden; }
  @media(max-width:480px) { .sv-home { height: 100svh; } }
  html, body { height: 100%; overflow: hidden; }
  body.admin-open { overflow: hidden; }
  html { scroll-behavior: smooth; }
  body { background: var(--blk); color: var(--txt); font-family: var(--fb); -webkit-font-smoothing: antialiased; overflow-x: hidden; }
  #root { height: 100%; display: flex; flex-direction: column; overflow: hidden; min-height: 0; }

  /* HEADER — barra flutuante sem fundo próprio, sobreposta ao canvas */
  .hdr {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    height: 58px; padding: 0 24px;
    display: flex; align-items: center; justify-content: space-between;
    background: rgba(6,6,6,0.35);
    backdrop-filter: blur(20px) saturate(180%);
    -webkit-backdrop-filter: blur(20px) saturate(180%);
    border-bottom: 1px solid rgba(255,255,255,0.04);
    box-shadow: none;
    pointer-events: none; /* cliques passam para o canvas exceto nos filhos */
  }
  /* header fixed, page-content fills entire viewport height */
  .page-content { position: relative; flex: 1; display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; min-height: 0; padding-top: 58px; }

  /* Logo e nav ficam clicáveis */
  .logo, .nav { pointer-events: all; }

  .logo { display: flex; align-items: center; gap: 9px; cursor: pointer; }
  .nav { display: flex; gap: 8px; align-items: center; }
  .nvbtn {
    display: flex; align-items: center; gap: 6px;
    padding: 7px 14px; border-radius: 8px; cursor: pointer;
    font-family: var(--fd); font-size: 10px; font-weight: 900;
    letter-spacing: 1.5px; text-transform: uppercase;
    transition: all 0.18s; position: relative; overflow: hidden;
    background: rgba(13,13,13,0.55);
    border: 1px solid rgba(255,255,255,0.1);
    color: rgba(255,255,255,0.45);
    backdrop-filter: blur(10px);
  }
  .nvbtn:hover {
    background: rgba(245,194,0,0.12);
    border-color: rgba(245,194,0,0.4);
    color: var(--y);
    box-shadow: 0 0 18px rgba(245,194,0,0.15), inset 0 0 10px rgba(245,194,0,0.06);
  }
  .nvbtn.on {
    background: var(--y);
    border-color: var(--y);
    color: #000;
    box-shadow: 0 0 22px rgba(245,194,0,0.45);
  }
  .nav-sep {
    width: 1px; height: 18px;
    background: linear-gradient(180deg, transparent, rgba(255,255,255,0.1), transparent);
  }

  /* HERO */
  .hero {
    position: relative; overflow: hidden;
    /* padding-top inclui altura da nav flutuante (58px) */
    padding: calc(58px + clamp(18px,3vh,36px)) 20px clamp(16px,3vh,32px);
    width: 100%; box-sizing: border-box;
    display: flex; flex-direction: column; align-items: center; text-align: center;
    flex-shrink: 0;
  }
  .hero-bg {
    position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(ellipse 65% 55% at 50% 0%, rgba(245,194,0,0.11) 0%, transparent 68%);
  }
  .hero-grid {
    position: absolute; inset: 0; pointer-events: none; opacity: 0.022;
    background-image: linear-gradient(var(--y) 1px, transparent 1px), linear-gradient(90deg, var(--y) 1px, transparent 1px);
    background-size: 44px 44px;
  }
  .hero-line { display: none; }
  .hero-tag {
    position: relative;
    display: inline-flex; align-items: center; gap: 5px;
    padding: 4px 13px; margin-bottom: clamp(10px,2vh,18px);
    border-radius: 100px; border: 1px solid var(--by); background: rgba(245,194,0,0.07);
    font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--y);
    animation: animD .45s ease both;
  }
  .hero-title {
    position: relative;
    font-family: var(--fd); font-weight: 900; text-transform: uppercase;
    font-size: clamp(28px, 5.5vw, 64px); line-height: 0.93; letter-spacing: -.5px;
    animation: animD .45s .07s ease both;
  }
  .hero-title .acc { color: var(--y); display: block; margin-top: 3px; }
  .hero-sub { display: none; }
  .hero-stats {
    display: flex; align-items: center; gap: 0;
    margin-top: clamp(12px,2vh,20px);
    background: rgba(0,0,0,0.28); border: 1px solid rgba(245,194,0,0.14);
    border-radius: 50px; overflow: hidden; backdrop-filter: blur(8px);
    animation: animD .45s .14s ease both;
  }
  .hero-stat {
    display: flex; flex-direction: column; align-items: center;
    padding: 10px 22px; gap: 1px;
  }
  .hero-stat-n {
    font-family: var(--fd); font-size: 18px; font-weight: 900; color: var(--y);
    letter-spacing: -0.5px; line-height: 1;
  }
  .hero-stat-l {
    font-size: 9px; font-weight: 700; letter-spacing: 1.5px;
    text-transform: uppercase; color: rgba(255,255,255,0.35);
  }
  .hero-stat-div {
    width: 1px; height: 28px; flex-shrink: 0;
    background: linear-gradient(180deg, transparent, rgba(245,194,0,0.25), transparent);
  }

  @keyframes animD { from{opacity:0;transform:translateY(-12px)} to{opacity:1;transform:translateY(0)} }
  @keyframes animU { from{opacity:0;transform:translateY(16px)}  to{opacity:1;transform:translateY(0)} }
  @keyframes pop   { from{opacity:0;transform:scale(.96) translateY(14px)} to{opacity:1;transform:scale(1) translateY(0)} }

  /* ── ENERGY EFFECTS ───────────────────────────────────────────────── */
  @keyframes orb-drift {
    0%,100% { transform: translate(0,0) scale(1); opacity:0.45; }
    33%     { transform: translate(18px,-14px) scale(1.15); opacity:0.7; }
    66%     { transform: translate(-12px, 10px) scale(0.9); opacity:0.35; }
  }
  @keyframes orb-drift2 {
    0%,100% { transform: translate(0,0) scale(1); opacity:0.35; }
    40%     { transform: translate(-22px,16px) scale(1.2); opacity:0.6; }
    70%     { transform: translate(12px,-10px) scale(0.85); opacity:0.3; }
  }
  @keyframes scanline {
    0%   { transform: translateY(-100%); opacity:0; }
    8%   { opacity:0.7; }
    92%  { opacity:0.4; }
    100% { transform: translateY(1200%); opacity:0; }
  }
  @keyframes particle-float {
    0%   { transform: translateY(0) translateX(0) scale(1); opacity:0.9; }
    50%  { transform: translateY(-28px) translateX(6px) scale(1.4); opacity:1; }
    100% { transform: translateY(-58px) translateX(-4px) scale(0.3); opacity:0; }
  }

  .hero-orb {
    position:absolute; pointer-events:none; border-radius:50%;
    background: radial-gradient(circle, rgba(245,194,0,0.18) 0%, transparent 70%);
  }
  .ho1 { animation: orb-drift  9s ease-in-out infinite; }
  .ho2 { animation: orb-drift2 12s ease-in-out 2s infinite; }

  .hero-scanline { display: none; }

  .hero-particle {
    position:absolute; pointer-events:none; border-radius:50%;
    width:3px; height:3px; background:#F5C200;
    box-shadow: 0 0 5px #F5C200, 0 0 10px rgba(245,194,0,0.4);
  }

  /* ── ENERGY BOLTS ─────────────────────────────────────────────── */
  @keyframes bolt-float {
    0%   { opacity:0;    transform: translateY(0px)    scale(0.8) rotate(var(--r,0deg)); }
    15%  { opacity:0.55; }
    50%  { opacity:0.3;  transform: translateY(-22px)  scale(1.1) rotate(var(--r,0deg)); }
    85%  { opacity:0.5; }
    100% { opacity:0;    transform: translateY(-45px)  scale(0.7) rotate(var(--r,0deg)); }
  }
  .energy-bolt {
    filter: drop-shadow(0 0 4px rgba(245,194,0,0.8)) drop-shadow(0 0 10px rgba(245,194,0,0.3));
    animation: bolt-float 5s ease-in-out infinite;
  }

  /* ── ELECTRIC ARC on orbs ─────────────────────────────────────── */
  @keyframes arc-pulse {
    0%,100% { opacity:0; transform:scale(0.95); }
    10%,90% { opacity:0.04; }
    50%     { opacity:0.12; transform:scale(1.02); }
  }
  .hero-orb::after {
    content:'';
    position:absolute; inset:-3px; border-radius:50%;
    border:1px solid rgba(245,194,0,0.15);
    animation: arc-pulse 4s ease-in-out infinite;
  }
  .hp1 { animation: particle-float 3s   ease-out 0s    infinite; }
  .hp2 { animation: particle-float 4s   ease-out 0.8s  infinite; }
  .hp3 { animation: particle-float 3.5s ease-out 1.6s  infinite; }
  .hp4 { animation: particle-float 2.8s ease-out 2.2s  infinite; }
  .hp5 { animation: particle-float 4.2s ease-out 0.4s  infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes shim  { from{transform:translateX(-100%)} to{transform:translateX(200%)} }

  /* SEARCH SECTION */
  .swrap {
    padding: 0 20px clamp(16px,3vh,40px); max-width: 700px; margin: 0 auto; width: 100%;
    box-sizing: border-box;
    animation: animU .45s .2s ease both;
    flex-shrink: 0;
  }
  .scard {
    background: var(--s1); border: 1px solid var(--bd);
    border-radius: 14px; padding: clamp(14px,2.5vh,24px);
    box-shadow: 0 14px 40px rgba(0,0,0,.55);
  }

  .sgrid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; margin-bottom: 10px; }
  @media(max-width:540px){ .sgrid { grid-template-columns: 1fr; gap: 6px; margin-bottom: 8px; } }

  .sblk { display: flex; flex-direction: column; gap: 5px; }
  .slbl { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--mut); }
  .swrp { position: relative; }
  .ssel {
    width: 100%; appearance: none;
    background: var(--s2); border: 1px solid var(--bd);
    border-radius: var(--r); padding: 11px 36px 11px 13px;
    color: var(--txt); font-family: var(--fb); font-size: 14px; font-weight: 500;
    cursor: pointer; outline: none; transition: border-color .15s, box-shadow .15s;
  }
  .ssel:focus { border-color: var(--y); box-shadow: 0 0 0 3px var(--yg); }
  .ssel:disabled { opacity: .28; cursor: not-allowed; }
  .ssel option { background: var(--s2); }
  .sarr { position: absolute; right: 10px; top: 50%; transform: translateY(-50%); color: var(--mut); pointer-events: none; }

  .gobtn {
    width: 100%; padding: clamp(10px,1.8vh,14px); border-radius: var(--r); border: none; cursor: pointer;
    background: var(--y); color: #000;
    font-family: var(--fd); font-size: 17px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase;
    display: flex; align-items: center; justify-content: center; gap: 8px;
    transition: all .17s; position: relative; overflow: hidden;
  }
  .gobtn::before {
    content:''; position:absolute; top:0; left:-100%; width:50%; height:100%;
    background: linear-gradient(90deg,transparent,rgba(255,255,255,.22),transparent);
  }
  .gobtn:hover:not(:disabled) { background: var(--y2); transform: translateY(-1px); box-shadow: 0 5px 18px rgba(245,194,0,.32); }
  .gobtn:hover:not(:disabled)::before { animation: shim .5s ease; }
  .gobtn:active:not(:disabled) { transform: translateY(0); }
  .gobtn:disabled { background: var(--s3); color: var(--dim); cursor: not-allowed; }


  /* RESULT */
  .res {
    margin-top: 18px; border-radius: 12px; overflow: hidden;
    border: 1px solid var(--by);
    background: linear-gradient(140deg, var(--s1) 0%, rgba(245,194,0,.04) 100%);
    box-shadow: 0 0 28px rgba(245,194,0,.07);
    animation: pop .4s cubic-bezier(.34,1.56,.64,1) both;
  }
  .res-top {
    padding: 10px 18px;
    background: rgba(245,194,0,.09); border-bottom: 1px solid var(--by);
    display: flex; justify-content: space-between; align-items: center;
  }
  .res-lbl { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--y); }
  .res-ok  { display: flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; color: var(--grn); }
  .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--grn); animation: pulse 2s infinite; }
  .res-body { padding: 22px 18px; display: flex; gap: 18px; align-items: flex-start; }
  @media(max-width:460px){ .res-body { flex-direction: column; } }

  /* battery graphic */
  .bat {
    flex-shrink: 0; width: 76px; height: 58px;
    background: var(--y); border-radius: 7px; border: 3px solid var(--yd);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px;
    position: relative; box-shadow: 0 4px 14px rgba(245,194,0,.25);
  }
  .bat::before {
    content:''; position:absolute; top:-7px; left:50%; transform:translateX(-50%);
    width:24px; height:7px; background: var(--yd); border-radius: 3px 3px 0 0;
  }
  .bat-m   { font-family: var(--fd); font-size: 21px; font-weight: 900; color: #000; line-height:1; }
  .bat-lbl { font-size: 6px; font-weight: 900; letter-spacing: 1px; color: rgba(0,0,0,.55); text-transform: uppercase; }

  .ri { flex: 1; min-width: 0; }
  .rcode { font-family: var(--fd); font-size: 30px; font-weight: 900; color: var(--y); line-height: 1; }
  .rdesc { font-size: 13px; color: var(--mut); margin-top: 4px; font-weight: 300; }
  .specs { display: flex; gap: 7px; margin-top: 12px; flex-wrap: wrap; }
  .spec {
    padding: 4px 11px; border-radius: 100px;
    background: var(--s2); border: 1px solid var(--bd);
    font-size: 11px; font-weight: 600; color: var(--txt);
  }
  .spec span { color: var(--mut); font-weight: 400; }
  .spec-y { background: rgba(245,194,0,.1); border-color: var(--by); color: var(--y); }
  .racts { display: flex; gap: 8px; margin-top: 14px; flex-wrap: wrap; }
  .act {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 9px 16px; border-radius: 8px; border: none; cursor: pointer;
    font-family: var(--fb); font-size: 12px; font-weight: 600; transition: all .15s; text-decoration: none;
  }
  .act-wa  { background: var(--y); color: #000; }
  .act-wa:hover { background: #e6b800; transform: translateY(-1px); }
  .act-sec { background: var(--s2); color: var(--txt); border: 1px solid var(--bd); }
  .act-sec:hover { background: var(--s3); }

  /* no result */
  .nores {
    margin-top: 18px; padding: 26px; text-align: center;
    background: var(--s1); border: 1px dashed var(--bd); border-radius: 12px;
    animation: animU .3s ease;
  }
  .nores-ic { font-size: 34px; margin-bottom: 9px; opacity: .3; }
  .nores-t  { font-size: 14px; color: var(--mut); }
  .nores-s  { font-size: 12px; color: var(--dim); margin-top: 4px; }

  /* ── MOURA-STYLE RESULT CARD ─────────────────────────────────────── */
  @keyframes mres-in {
    from { opacity:0; transform: scale(.97) translateY(8px); }
    to   { opacity:1; transform: scale(1) translateY(0); }
  }
  .mres-card {
    border-radius: 14px; overflow: hidden;
    border: 1px solid rgba(245,194,0,.2);
    background: var(--s1);
    box-shadow: 0 0 0 1px rgba(245,194,0,.06), 0 16px 48px rgba(0,0,0,.55);
    animation: mres-in .38s cubic-bezier(.22,1,.36,1) both;
  }
  .mres-header {
    display: flex; align-items:center; justify-content:space-between;
    padding: 12px 16px;
    border-bottom: 1px solid rgba(255,255,255,.06);
    background: rgba(0,0,0,.25);
  }
  .mres-title {
    font-family: var(--fd); font-size: 14px; font-weight: 900;
    letter-spacing: 0.5px; text-transform: uppercase; color: var(--txt);
  }
  .mres-close-btn {
    background:none; border:none; color:var(--dim); cursor:pointer;
    font-size:14px; padding:4px 6px; border-radius:5px; transition:color .12s;
    line-height:1;
  }
  .mres-close-btn:hover { color:var(--y); }

  .mres-body {
    display: flex; gap: 0; align-items: stretch;
  }
  @media(max-width:600px){
    .mres-body { flex-direction: column; }
  }

  /* img col */
  .mres-img-col {
    flex-shrink: 0; width: 140px;
    display: flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;
    padding: 20px 12px;
    border-right: 1px solid rgba(255,255,255,.06);
    background: rgba(245,194,0,.03);
  }
  @media(max-width:600px){ .mres-img-col { width:100%; flex-direction:row; justify-content:center; border-right:none; border-bottom:1px solid rgba(255,255,255,.06); padding:16px; } }
  .mres-img-wrap {
    display:flex; align-items:center; justify-content:center;
  }
  .mres-code-badge { text-align:center; }

  /* specs col */
  .mres-specs-col {
    flex: 1; padding: 18px 18px 16px; min-width: 0;
    border-right: 1px solid rgba(255,255,255,.06);
  }
  .mres-spec-grid {
    display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px;
    margin-bottom: 12px;
  }
  .mres-spec-item {
    display:flex; flex-direction:column; gap:2px;
  }
  .mres-spec-lbl {
    font-size:10px; font-weight:700; letter-spacing:1.5px;
    text-transform:uppercase; color:var(--mut);
  }
  .mres-spec-val {
    font-size:18px; font-weight:900; color:var(--txt); font-family:var(--fd); line-height:1.1;
  }
  .mres-spec-val em { font-size:10px; font-style:normal; color:var(--mut); font-weight:600; font-family:var(--fb); }
  .mres-desc {
    font-size:11px; color:var(--dim); line-height:1.4;
    border-top:1px solid rgba(255,255,255,.04); padding-top:10px;
  }

  /* CTA col */
  .mres-cta-col {
    flex-shrink:0; width:180px;
    display:flex; align-items:stretch;
    padding:0;
  }
  @media(max-width:600px){ .mres-cta-col { width:100%; } }
  .mres-cta-box {
    flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center;
    padding:18px 14px; gap:4px;
    background:rgba(0,0,0,.2);
  }
  .mres-dealer-btn {
    width:100%; padding:12px 10px; border-radius:10px; border:none; cursor:pointer;
    background:var(--y); color:#000;
    font-family:var(--fd); font-size:13px; font-weight:900; letter-spacing:1px;
    text-transform:uppercase;
    transition:all .16s; position:relative; overflow:hidden;
    margin-top:4px;
  }
  .mres-dealer-btn:hover { background:var(--y2); transform:translateY(-1px); box-shadow:0 5px 18px rgba(245,194,0,.35); }

  /* suggestion item brand tag */
  .usearch-item-left { display:flex; flex-direction:column; gap:1px; min-width:0; }
  .usearch-item-brand-tag {
    font-size:9px; font-weight:800; letter-spacing:2px;
    text-transform:uppercase; color:var(--dim);
  }

  /* ── UNIFIED SMART SEARCH ─────────────────────────────────────────── */
  .usearch-wrap  { position: relative; }
  .usearch-box {
    display: flex; align-items: center; gap: 10px;
    background: var(--s2); border: 1.5px solid var(--bd);
    border-radius: 12px; padding: 4px 4px 4px 14px;
    transition: border-color .2s, box-shadow .2s;
    min-height: 52px;
  }
  .usearch-box.usearch-open,
  .usearch-box:focus-within { border-color: var(--y); box-shadow: 0 0 0 3px var(--yg); }
  .usearch-input {
    flex: 1; background: transparent; border: none; outline: none;
    color: var(--txt); font-family: var(--fb); font-size: 15px; font-weight: 500;
    padding: 10px 0; min-width: 0;
  }
  .usearch-input::placeholder { color: var(--dim); font-weight: 400; }
  .usearch-clear {
    background:none; border:none; color:var(--dim); cursor:pointer;
    font-size:13px; padding:4px 6px; border-radius:5px; flex-shrink:0;
    transition: color .12s;
  }
  .usearch-clear:hover { color: var(--y); }
  .usearch-btn {
    flex-shrink:0; height:42px; width:42px; border-radius:9px; border:none;
    background: var(--y); color: #000; cursor:pointer;
    display:flex; align-items:center; justify-content:center;
    transition: all .15s;
  }
  .usearch-btn:hover:not(:disabled) { background: var(--y2); transform: scale(1.05); }
  .usearch-btn:disabled { background: var(--s3); color: var(--dim); cursor:not-allowed; }

  .usearch-drop {
    position: absolute; top: calc(100% + 6px); left: 0; right: 0; z-index: 300;
    background: var(--s1); border: 1px solid var(--y);
    border-radius: 14px;
    box-shadow: 0 16px 48px rgba(0,0,0,.7), 0 0 0 1px rgba(245,194,0,.08);
    max-height: 400px; overflow-y: auto;
    animation: animU .18s ease;
  }
  .usearch-drop::-webkit-scrollbar { width: 4px; }
  .usearch-drop::-webkit-scrollbar-track { background: transparent; }
  .usearch-drop::-webkit-scrollbar-thumb { background: var(--bd); border-radius: 4px; }

  /* Brand pills row */
  .usearch-brands-row { padding: 14px 14px 10px; }
  .usearch-section-lbl {
    display: block; font-size:10px; font-weight:700; letter-spacing:2px;
    text-transform:uppercase; color:var(--mut); margin-bottom:10px;
  }
  .usearch-brand-pills { display: flex; flex-wrap: wrap; gap: 6px; }
  .ubrand-pill {
    display: flex; align-items:center; gap:6px;
    padding: 5px 10px; border-radius:20px; border:1px solid var(--bd);
    background: var(--s2); cursor:pointer; color:var(--txt);
    font-family:var(--fb); font-size:11px; font-weight:700;
    transition: all .14s; white-space:nowrap;
  }
  .ubrand-pill:hover { border-color:var(--y); background:rgba(245,194,0,.07); color:var(--y); }

  /* Suggestions */
  .usearch-results { padding: 6px 0 8px; }
  .usearch-brand-group { margin-bottom: 2px; }
  .usearch-brand-header {
    display: flex; align-items:center; gap:8px;
    padding: 8px 14px 5px;
    position: sticky; top: 0;
    background: var(--s1); z-index: 1;
    border-bottom: 1px solid rgba(255,255,255,.04);
  }
  .usearch-brand-name { font-size:11px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase; color:var(--mut); flex:1; }
  .usearch-brand-count {
    font-size:10px; font-weight:700; color:var(--dim);
    background:var(--s3); border-radius:20px; padding:1px 7px;
  }
  .usearch-item {
    display:flex; align-items:center; justify-content:space-between;
    padding: 9px 14px 9px 46px; cursor:pointer;
    transition: background .1s;
    border-bottom: 1px solid rgba(255,255,255,.03);
  }
  .usearch-item:last-child { border-bottom:none; }
  .usearch-item:hover { background: rgba(245,194,0,.08); }
  .usearch-item-model { font-size:13px; font-weight:500; color:var(--txt); }
  .usearch-item-year {
    font-size:11px; font-weight:700; color:var(--y);
    background:rgba(245,194,0,.1); border-radius:5px; padding:2px 7px; flex-shrink:0;
  }

  /* Empty */
  .usearch-empty { padding:30px; text-align:center; }

  /* History */
  .usearch-hist { padding:12px 14px 10px; border-top:1px solid rgba(255,255,255,.05); }
  .usearch-hist-item {
    display:flex; align-items:center; padding:8px 4px; cursor:pointer;
    font-size:12px; color:var(--mut); border-radius:7px;
    transition: background .1s, color .1s;
  }
  .usearch-hist-item:hover { background:rgba(245,194,0,.08); color:var(--txt); }

  /* Hint */
  .usearch-hint {
    font-size:11px; color:var(--dim); text-align:center;
    margin-top:10px; letter-spacing:0.3px;
  }

  /* AUTOCOMPLETE (legacy, keep for admin) */

  .ac-wrap  { position: relative; }
  .ac-box   {
    display: flex; align-items: center; gap: 8px;
    background: var(--s2); border: 1px solid var(--bd);
    border-radius: var(--r); padding: 0 12px; cursor: text;
    transition: border-color .15s, box-shadow .15s;
    min-height: 42px;
  }
  .ac-box:focus-within { border-color: var(--y); box-shadow: 0 0 0 3px var(--yg); }
  .ac-box.ac-disabled  { opacity: .3; cursor: not-allowed; }
  .ac-input {
    flex: 1; background: transparent; border: none; outline: none;
    color: var(--txt); font-family: var(--fb); font-size: 14px; font-weight: 500;
    padding: 11px 0; cursor: text; min-width: 0;
  }
  .ac-input::placeholder { color: var(--dim); }
  .ac-input:disabled { cursor: not-allowed; }
  .ac-clear {
    background: none; border: none; color: var(--dim); cursor: pointer;
    font-size: 12px; padding: 2px 4px; line-height: 1; border-radius: 4px;
    transition: color .12s; flex-shrink: 0;
  }
  .ac-clear:hover { color: var(--y); }
  .ac-drop {
    position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 200;
    background: var(--s2); border: 1px solid var(--y); border-radius: 10px;
    box-shadow: 0 8px 32px rgba(0,0,0,.6);
    max-height: 220px; overflow-y: auto;
    animation: animU .15s ease;
  }
  .ac-drop::-webkit-scrollbar       { width: 4px; }
  .ac-drop::-webkit-scrollbar-track { background: transparent; }
  .ac-drop::-webkit-scrollbar-thumb { background: var(--bd); border-radius: 4px; }
  .ac-item {
    padding: 9px 14px; font-size: 13px; cursor: pointer; color: var(--txt);
    transition: background .1s, color .1s;
    border-bottom: 1px solid rgba(255,255,255,.04);
  }
  .ac-item:last-child { border-bottom: none; }
  .ac-item:hover      { background: rgba(245,194,0,.1); color: var(--y); }
  .ac-sel             { background: rgba(245,194,0,.08); color: var(--y); font-weight: 700; }
  .ac-empty { padding: 12px 14px; font-size: 12px; color: var(--dim); text-align: center; }

  /* RESULT CARD v2 */
  @keyframes res2-in {
    from { opacity:0; transform: scale(.97) translateY(10px); }
    to   { opacity:1; transform: scale(1)   translateY(0); }
  }
  @keyframes bar-grow { from { transform: scaleX(0); transform-origin: left; } to { transform: scaleX(1); transform-origin: left; } }

  .res2 {
    margin-top: 18px; border-radius: 14px; overflow: hidden;
    border: 1px solid var(--by);
    background: linear-gradient(150deg, #161616 0%, #111 50%, rgba(245,194,0,.04) 100%);
    box-shadow: 0 0 0 1px rgba(245,194,0,.08), 0 12px 40px rgba(0,0,0,.5);
    animation: res2-in .4s cubic-bezier(.22,1,.36,1) both;
  }
  .res2-topbar {
    display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;
    padding: 10px 18px; border-bottom: 1px solid rgba(245,194,0,.1);
    background: rgba(245,194,0,.04);
  }
  .res2-body {
    display: flex; gap: 0; align-items: stretch;
  }
  @media(max-width:500px){ .res2-body { flex-direction: column; } }

  /* Image column */
  .res2-img-col {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 10px; padding: 24px 20px;
    border-right: 1px solid rgba(245,194,0,.08);
    background: radial-gradient(ellipse 80% 70% at 50% 40%, rgba(245,194,0,.06) 0%, transparent 70%);
    min-width: 150px;
  }
  @media(max-width:500px){ .res2-img-col { border-right: none; border-bottom: 1px solid rgba(245,194,0,.08); flex-direction: row; padding: 16px 18px; } }
  .res2-img-wrap { position: relative; display: flex; align-items: center; justify-content: center; }
  .res2-img-glow {
    position: absolute; width: 100px; height: 100px; border-radius: 50%;
    background: radial-gradient(circle, rgba(245,194,0,.18) 0%, transparent 70%);
    animation: bolt-glow 2.4s ease-in-out infinite;
  }
  .bat2 {
    width: 100px; height: 100px; border-radius: 12px; position: relative; z-index: 1;
    background: linear-gradient(145deg,#1e1e1e,#0d0d0d); border: 1px solid var(--bd);
    display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  }
  .res2-type-badge {
    padding: 3px 12px; border-radius: 100px;
    background: rgba(245,194,0,.12); border: 1px solid var(--by);
    font-size: 10px; font-weight: 800; color: var(--y);
    letter-spacing: 1.5px; text-transform: uppercase; font-family: var(--fb);
  }

  /* Info column */
  .res2-info { flex: 1; padding: 22px 22px 20px; display: flex; flex-direction: column; gap: 0; min-width: 0; }
  .res2-code {
    font-family: var(--fd); font-size: 36px; font-weight: 900;
    color: var(--y); line-height: 1; letter-spacing: -1px;
  }
  .res2-desc { font-size: 13px; color: var(--mut); margin-top: 5px; font-weight: 300; line-height: 1.5; }

  /* Specs row */
  .res2-specs {
    display: flex; align-items: center; gap: 0;
    margin-top: 18px; padding: 14px 0;
    border-top: 1px solid rgba(255,255,255,.05);
    border-bottom: 1px solid rgba(255,255,255,.05);
  }
  .res2-spec { flex: 1; text-align: center; }
  .res2-spec-val {
    font-family: var(--fd); font-size: 26px; font-weight: 900; color: var(--txt); line-height: 1;
  }
  .res2-spec-val span { font-size: 13px; color: var(--mut); font-weight: 400; font-family: var(--fb); margin-left: 1px; }
  .res2-spec-lbl { font-size: 10px; color: var(--dim); text-transform: uppercase; letter-spacing: 1.5px; margin-top: 3px; }
  .res2-spec-div { width: 1px; height: 36px; background: rgba(255,255,255,.07); flex-shrink: 0; }

  /* CCA bar */
  .res2-bar-wrap { margin-top: 16px; }
  .res2-bar-track {
    height: 4px; background: rgba(255,255,255,.07); border-radius: 4px; overflow: hidden;
  }
  .res2-bar-fill {
    height: 100%; border-radius: 4px;
    background: linear-gradient(90deg, #F5C200, #ffe566);
    box-shadow: 0 0 8px rgba(245,194,0,.5);
    animation: bar-grow .8s cubic-bezier(.22,1,.36,1) .2s both;
  }

  /* Actions */
  .res2-actions { display: flex; gap: 8px; margin-top: 18px; flex-wrap: wrap; }

  /* ADMIN */
  /* ── ADMIN LAYOUT ── */
  /* Admin view needs to clear the fixed nav bar */
  .admin       { position: fixed; top: 58px; left: 0; right: 0; bottom: 0; display: flex; flex-direction: column; background: var(--blk); z-index: 10; }
  .admin-tabs  {
    display: flex; flex-wrap: nowrap; gap: 3px; align-items: center;
    background: rgba(13,13,13,0.97); backdrop-filter: blur(12px);
    padding: 8px 16px; border-bottom: 1px solid var(--bd);
    flex-shrink: 0; overflow-x: auto;
  }
  .admin-tabs::-webkit-scrollbar { height: 3px; }
  .admin-tabs::-webkit-scrollbar-thumb { background: var(--bd); border-radius: 2px; }
  .admin-content { flex: 1; overflow-y: auto; overflow-x: hidden; background: var(--blk); }

  .tab {
    padding: 7px 18px; border-radius: 6px; border: none; cursor: pointer;
    font-family: var(--fb); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;
    transition: all .14s; background: transparent; color: var(--mut);
  }
  .tab:hover:not(.on) { color: var(--txt); }
  .tab.on { background: var(--y); color: #000; }

  /* acard */
  .acard { background: var(--s1); border: 1px solid var(--bd); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column; flex: 1; }
  .acard-hdr { padding: 16px 20px; border-bottom: 1px solid var(--bd); display: flex; justify-content: space-between; align-items: center; }
  .acard-tit { font-family: var(--fd); font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
  .acard-cnt { font-size: 12px; color: var(--mut); }

  /* form */
  .frow { display: flex; gap: 9px; flex-wrap: wrap; align-items: flex-end; padding: 14px 20px; background: var(--s2); border-bottom: 1px solid var(--bd); }
  .ff  { display: flex; flex-direction: column; gap: 4px; min-width: 90px; flex: 1; }
  .fsm { flex: 0 0 76px; min-width: 76px; }
  .fl  { font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--mut); }
  .fi  {
    background: var(--s1); border: 1px solid var(--bd); border-radius: 7px;
    padding: 8px 11px; color: var(--txt); font-family: var(--fb); font-size: 13px;
    outline: none; transition: border-color .14s, box-shadow .14s; width: 100%;
  }
  .fi:focus { border-color: var(--y); box-shadow: 0 0 0 3px var(--yg); }
  .fsel {
    background: var(--s1); border: 1px solid var(--bd); border-radius: 7px;
    padding: 8px 11px; color: var(--txt); font-family: var(--fb); font-size: 13px;
    outline: none; appearance: none; cursor: pointer; width: 100%;
  }
  .fsel:focus { border-color: var(--y); box-shadow: 0 0 0 3px var(--yg); }
  .fsel option { background: var(--s2); }
  .fadd {
    padding: 8px 18px; border-radius: 7px; border: none; cursor: pointer;
    background: var(--y); color: #000;
    font-family: var(--fb); font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px;
    transition: all .14s; white-space: nowrap; flex-shrink: 0;
  }
  .fadd:hover { background: var(--y2); }

  /* table */
  .twrap { padding: 0 20px 20px; overflow-x: auto; overflow-y: auto; flex: 1; min-height: 0; }
  .twrap table { border-collapse: collapse; width: 100%; }
  .twrap thead th { position: sticky; top: 0; background: var(--s2); z-index: 2; }
  table  { width: 100%; border-collapse: collapse; }
  th { text-align: left; font-size: 10px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: var(--mut); padding: 9px 9px; border-bottom: 1px solid var(--bd); white-space: nowrap; }
  td { padding: 10px 9px; border-bottom: 1px solid rgba(255,255,255,.03); font-size: 13px; }
  tr:last-child td { border-bottom: none; }
  tr:hover td { background: rgba(255,255,255,.012); }
  .bdg { display: inline-block; padding: 2px 9px; border-radius: 100px; font-size: 11px; font-weight: 700; }
  .bdy { background: rgba(245,194,0,.1); color: var(--y); }
  .delbtn {
    width: 28px; height: 28px; border-radius: 6px; border: none; cursor: pointer;
    background: rgba(239,68,68,.1); color: #ef4444;
    display: flex; align-items: center; justify-content: center; transition: all .14s;
  }
  .delbtn:hover { background: rgba(239,68,68,.2); }
  .empty td { text-align: center; padding: 32px; color: var(--dim); font-size: 13px; }

  /* toast */
  .toast {
    position: fixed; bottom: 18px; right: 18px; z-index: 9999;
    background: var(--s2); border: 1px solid var(--bd); border-radius: 9px;
    padding: 11px 16px; font-size: 13px;
    display: flex; align-items: center; gap: 7px;
    box-shadow: 0 6px 20px rgba(0,0,0,.4); animation: animU .25s ease;
  }
  .toast.ok  { border-color: var(--grn); }
  .toast.err { border-color: #ef4444; }


  /* ── MATCH FLASH ─────────────────────────────────────────────── */
  @keyframes match-flash {
    0%   { box-shadow: 0 0 0 0 rgba(245,194,0,0), 0 0 0 0 rgba(245,194,0,0); }
    18%  { box-shadow: 0 0 0 8px rgba(245,194,0,0.55), 0 0 60px 20px rgba(245,194,0,0.22); }
    55%  { box-shadow: 0 0 0 22px rgba(245,194,0,0.1), 0 0 80px 30px rgba(245,194,0,0.07); }
    100% { box-shadow: 0 0 0 36px rgba(245,194,0,0), 0 0 0 0 rgba(245,194,0,0); }
  }
  @keyframes match-border {
    0%,100% { border-color: rgba(245,194,0,0.18); }
    20%     { border-color: rgba(245,194,0,0.95); }
    65%     { border-color: rgba(245,194,0,0.35); }
  }
  @keyframes scan-line {
    0%   { top: 0%; opacity:0; }
    5%   { opacity:1; }
    95%  { opacity:0.7; }
    100% { top:100%; opacity:0; }
  }
  .mres-card.matched { animation: mres-in .38s cubic-bezier(.22,1,.36,1) both, match-border 1s ease both, match-flash 1s ease both; }
  .mres-scan { position:absolute; left:0; right:0; height:2px; pointer-events:none; z-index:20;
    background: linear-gradient(90deg, transparent, rgba(245,194,0,0.9) 40%, rgba(255,255,255,0.7) 50%, rgba(245,194,0,0.9) 60%, transparent);
    animation: scan-line 0.65s ease-out 0.08s both; }

  /* ── REVERSE SEARCH ─────────────────────────────────────────── */
  .rev-wrap { width:100%; flex:1; display:flex; flex-direction:column; position:relative; overflow-x:hidden; overflow-y:auto; }
  .rev-hero {
    position:relative; overflow:visible;
    padding: calc(58px + clamp(18px,3vh,36px)) 20px clamp(12px,2vh,24px);
    display:flex; flex-direction:column; align-items:center; text-align:center; flex-shrink:0;
  }
  .rev-input-row { display:flex; gap:10px; width:100%; max-width:520px; }
  .rev-input {
    flex:1; background:var(--s2); border:1.5px solid var(--bd); border-radius:12px;
    padding:14px 18px; color:var(--txt); font-family:var(--fd);
    font-size:17px; font-weight:900; letter-spacing:3px; text-transform:uppercase;
    outline:none; transition:border-color .2s, box-shadow .2s;
  }
  .rev-input::placeholder { color:var(--dim); font-weight:400; letter-spacing:1px; font-size:13px; font-family:var(--fb); text-transform:none; }
  .rev-input:focus { border-color:var(--y); box-shadow:0 0 0 3px var(--yg); }
  .rev-btn {
    padding:14px 20px; border-radius:12px; border:none; cursor:pointer;
    background:var(--y); color:#000; font-family:var(--fd); font-size:13px;
    font-weight:900; letter-spacing:1.5px; text-transform:uppercase; transition:all .16s;
  }
  .rev-btn:hover:not(:disabled) { background:var(--y2); transform:translateY(-1px); box-shadow:0 5px 18px rgba(245,194,0,.35); }
  .rev-btn:disabled { background:var(--s3); color:var(--dim); cursor:not-allowed; }
  .rev-chips { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:12px; }
  .rev-chip {
    padding:4px 12px; border-radius:20px; border:1px solid var(--bd);
    background:var(--s2); cursor:pointer; color:var(--mut);
    font-family:var(--fd); font-size:11px; font-weight:700; letter-spacing:1px; transition:all .14s;
  }
  .rev-chip:hover { border-color:var(--y); color:var(--y); background:rgba(245,194,0,.07); }
  .rev-bat-header {
    display:flex; align-items:center; gap:14px; padding:14px 16px; border-radius:12px; margin-bottom:14px;
    background:linear-gradient(135deg, rgba(245,194,0,.1) 0%, rgba(245,194,0,.04) 100%);
    border:1px solid rgba(245,194,0,.28);
  }
  .rev-bat-code { font-family:var(--fd); font-size:26px; font-weight:900; color:var(--y); letter-spacing:2px; }
  .rev-bat-specs { display:flex; gap:7px; flex-wrap:wrap; margin-top:4px; }
  .rev-spec-pill { padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700; background:var(--s2); border:1px solid var(--bd); color:var(--txt); }
  .rev-moto-list { display:flex; flex-direction:column; gap:6px; }
  @keyframes rev-item-in { from{opacity:0;transform:translateX(-8px)} to{opacity:1;transform:translateX(0)} }
  .rev-moto-item {
    display:flex; align-items:center; justify-content:space-between;
    padding:11px 14px; border-radius:10px; background:var(--s1); border:1px solid var(--bd);
    transition:border-color .14s; animation:rev-item-in .28s ease both;
  }
  .rev-moto-item:hover { border-color:var(--by); background:rgba(245,194,0,.03); }
  .rev-moto-brand { font-size:9px; font-weight:800; letter-spacing:2px; text-transform:uppercase; color:var(--dim); }
  .rev-moto-model { font-size:14px; font-weight:700; color:var(--txt); margin-top:1px; }
  .rev-moto-year { font-size:12px; font-weight:700; color:var(--y); background:rgba(245,194,0,.1); border-radius:6px; padding:3px 9px; flex-shrink:0; }
  .rev-empty { padding:32px; text-align:center; color:var(--mut); font-size:13px; }

  /* ── AUTOCOMPLETE DROPDOWN ────────────────────────────────────── */
  .rev-ac-drop {
    position:absolute; top:calc(100% + 6px); left:0; right:0; z-index:500;
    background:var(--s2); border:1.5px solid rgba(245,194,0,.35);
    border-radius:12px; overflow:hidden;
    box-shadow:0 12px 40px rgba(0,0,0,.7), 0 0 0 1px rgba(245,194,0,.08);
    animation:usearch-drop-in .15s ease both;
  }
  .rev-ac-item {
    display:flex; align-items:center; justify-content:space-between;
    padding:11px 14px; cursor:pointer; gap:8px;
    border-bottom:1px solid rgba(255,255,255,.04);
    transition:background .1s;
  }
  .rev-ac-item:last-child { border-bottom:none; }
  .rev-ac-item:hover { background:rgba(245,194,0,.08); }
  .rev-ac-code { font-family:var(--fd); font-size:14px; font-weight:900; letter-spacing:1.5px; color:var(--txt); }
  .rev-ac-meta { font-size:11px; color:var(--dim); margin-left:auto; white-space:nowrap; }

  /* ── COMPARE LAYOUT SIDE BY SIDE ─────────────────────────────── */
  .cmp-layout {
    display:grid;
    grid-template-columns:1fr 48px 1fr;
    gap:14px;
    align-items:start;
    width:100%;
    max-width:820px;
    margin-bottom:24px;
  }
  @media(max-width:600px) {
    .cmp-layout { grid-template-columns:1fr; }
    .cmp-vs-col { display:none; }
  }
  .cmp-vs-col {
    display:flex; align-items:flex-start; justify-content:center;
    padding-top:50px;
    font-family:var(--fd); font-size:18px; font-weight:900;
    color:rgba(245,194,0,.45); letter-spacing:3px;
  }
  .cmp-panel {
    background:var(--s2); border:1.5px dashed var(--bd); border-radius:14px;
    padding:16px; display:flex; flex-direction:column; gap:10px;
    transition:border-color .2s, box-shadow .2s;
  }
  .cmp-panel.filled {
    border-style:solid; border-color:rgba(245,194,0,.3);
    box-shadow:0 0 0 1px rgba(245,194,0,.06), 0 8px 30px rgba(0,0,0,.3);
  }
  .cmp-panel-lbl {
    font-size:9px; font-weight:800; letter-spacing:3px;
    text-transform:uppercase; color:var(--mut); text-align:center;
  }
  .cmp-panel-code {
    font-family:var(--fd); font-size:24px; font-weight:900; color:var(--y);
    letter-spacing:2px; display:flex; align-items:center; justify-content:space-between;
  }
  .cmp-panel-img {
    display:flex; justify-content:center; padding:8px 0;
    min-height:80px; align-items:center;
  }
  .cmp-panel-specs {
    display:grid; grid-template-columns:1fr 1fr; gap:8px;
    padding:10px; border-radius:10px; background:rgba(0,0,0,.2);
  }
  .cmp-panel-spec { display:flex; flex-direction:column; gap:1px; }
  .cmp-panel-spec-lbl { font-size:9px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:var(--dim); }
  .cmp-panel-spec-val { font-size:16px; font-weight:900; color:var(--txt); font-family:var(--fd); line-height:1.1; }
  .cmp-panel-spec-val em { font-size:10px; font-style:normal; color:var(--mut); font-weight:600; }
  .cmp-panel-spec-val.better { color:var(--y); }

  /* ── COMPARE VIEW ────────────────────────────────────────────── */
  .cmp-wrap { width:100%; flex:1; display:flex; flex-direction:column; position:relative; overflow:auto; }
  .cmp-hero {
    position:relative; overflow:hidden;
    padding: calc(58px + clamp(18px,3vh,36px)) 20px clamp(12px,2vh,24px);
    display:flex; flex-direction:column; align-items:center; text-align:center; flex-shrink:0;
  }
  .cmp-slots { display:grid; grid-template-columns:1fr 52px 1fr; gap:12px; align-items:start; margin-bottom:20px; width:100%; max-width:760px; }
  .cmp-slot {
    background:var(--s2); border:1.5px dashed var(--bd); border-radius:12px;
    padding:14px; display:flex; flex-direction:column; gap:8px; transition:border-color .2s;
  }
  .cmp-slot.filled { border-style:solid; border-color:rgba(245,194,0,.3); }
  .cmp-slot-lbl { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--mut); }
  .cmp-slot-code { font-family:var(--fd); font-size:20px; font-weight:900; color:var(--y); letter-spacing:2px; display:flex; align-items:center; justify-content:space-between; }
  .cmp-clear { background:none; border:none; color:var(--dim); cursor:pointer; font-size:13px; padding:2px 5px; transition:color .12s; }
  .cmp-clear:hover { color:var(--y); }
  .cmp-select {
    width:100%; background:var(--s1); border:1px solid var(--bd); border-radius:8px;
    padding:9px 12px; color:var(--txt); font-family:var(--fb); font-size:13px;
    outline:none; cursor:pointer; transition:border-color .15s;
  }
  .cmp-select:focus { border-color:var(--y); }
  .cmp-vs { display:flex; align-items:center; justify-content:center; padding-top:36px;
    font-family:var(--fd); font-size:20px; font-weight:900; color:rgba(245,194,0,.4); letter-spacing:2px; }
  @keyframes cmp-tbl-in { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
  .cmp-table { border-radius:14px; overflow:hidden; border:1px solid var(--bd); animation:cmp-tbl-in .35s ease both; width:100%; max-width:700px; }
  .cmp-row { display:grid; grid-template-columns:1fr 1fr 1fr; border-bottom:1px solid rgba(255,255,255,.04); }
  .cmp-row:last-child { border-bottom:none; }
  .cmp-row.hdr-row { background:rgba(245,194,0,.07); }
  .cmp-cell { padding:11px 14px; font-size:13px; display:flex; align-items:center; border-right:1px solid rgba(255,255,255,.04); }
  .cmp-cell:last-child { border-right:none; }
  .cmp-cell.lbl { font-size:10px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:var(--mut); }
  .cmp-cell.win  { color:var(--y); font-weight:800; }
  .cmp-cell.lose { color:var(--dim); }
  .cmp-cell.code { font-family:var(--fd); font-weight:900; font-size:15px; color:var(--y); letter-spacing:1px; }
  .cmp-delta { font-size:10px; color:#4ade80; font-weight:700; margin-left:6px; }
  .cmp-type { padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700; background:var(--s2); border:1px solid var(--bd); color:var(--txt); }
  .cmp-type.lithium { background:rgba(100,180,255,.1); border-color:rgba(100,180,255,.3); color:#64b4ff; }
  .cmp-type.agm     { background:rgba(245,194,0,.1);   border-color:rgba(245,194,0,.3);   color:var(--y); }
  .cmp-type.gel     { background:rgba(74,222,128,.1);  border-color:rgba(74,222,128,.3);  color:#4ade80; }


  /* ── CATALOG VIEW ────────────────────────────────────────────── */
  .cat-wrap { position:absolute; inset:0; display:flex; flex-direction:column; overflow-x:hidden; overflow-y:auto; }
  .cat-hero {
    position:relative; overflow:visible;
    padding: calc(58px + clamp(18px,3vh,36px)) 20px clamp(10px,2vh,20px);
    display:flex; flex-direction:column; align-items:center; text-align:center; flex-shrink:0;
  }
  .cat-filters {
    display:flex; flex-wrap:wrap; gap:8px; justify-content:center;
    margin-top:16px; max-width:700px;
  }
  .cat-filter-btn {
    display:flex; align-items:center; gap:6px;
    padding:7px 16px; border-radius:50px; cursor:pointer;
    font-family:var(--fd); font-size:11px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase;
    border:1.5px solid var(--bd); background:rgba(255,255,255,.04); color:var(--mut);
    transition:all .16s;
  }
  .cat-filter-btn:hover { border-color:rgba(245,194,0,.4); color:var(--y); background:rgba(245,194,0,.07); }
  .cat-filter-btn.active { background:var(--y); border-color:var(--y); color:#000; box-shadow:0 0 18px rgba(245,194,0,.35); }
  .cat-filter-btn .cat-count { font-size:10px; opacity:.7; }
  .cat-search-bar {
    display:flex; align-items:center; gap:0;
    background:var(--s2); border:1.5px solid var(--bd); border-radius:12px;
    padding:4px 14px; max-width:400px; width:100%; margin-top:12px;
    transition:border-color .2s;
  }
  .cat-search-bar:focus-within { border-color:rgba(245,194,0,.5); }
  .cat-search-input {
    flex:1; background:none; border:none; outline:none; color:var(--txt);
    font-family:var(--fb); font-size:13px; padding:8px 8px 8px 0;
  }
  .cat-search-input::placeholder { color:var(--dim); }
  .cat-grid {
    display:grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap:14px;
    padding:0 20px 40px;
    max-width:1100px; margin:0 auto; width:100%;
    box-sizing:border-box;
  }
  @media(max-width:480px) { .cat-grid { grid-template-columns:1fr 1fr; gap:10px; padding:0 12px 32px; } }
  @keyframes cat-card-in { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  .cat-card {
    background:var(--s1); border:1px solid var(--bd); border-radius:14px;
    padding:14px 14px 12px; display:flex; flex-direction:column; align-items:center; gap:8px;
    cursor:pointer; transition:border-color .18s, box-shadow .18s, transform .18s;
    animation:cat-card-in .3s ease both;
    position:relative;
  }
  .cat-card::before {
    content:''; position:absolute; inset:0; border-radius:14px;
    background:linear-gradient(135deg, rgba(245,194,0,.05) 0%, transparent 60%);
    opacity:0; transition:opacity .18s;
  }
  .cat-card:hover { border-color:rgba(245,194,0,.3); box-shadow:0 8px 30px rgba(0,0,0,.4); transform:translateY(-2px); }
  .cat-card:hover::before { opacity:1; }
  .cat-card-img {
    width:100px; height:100px; object-fit:contain;
    filter:drop-shadow(0 4px 12px rgba(245,194,0,.25));
    position:relative; z-index:1;
  }
  .cat-card-img-ph {
    width:100px; height:100px; border-radius:12px;
    background:var(--s2); display:flex; align-items:center; justify-content:center;
    font-size:32px; color:var(--dim);
  }
  .cat-card-cat {
    position:absolute; top:10px; right:10px;
    font-size:9px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase;
    padding:3px 8px; border-radius:20px;
    background:rgba(245,194,0,.12); border:1px solid rgba(245,194,0,.2); color:var(--y);
  }
  .cat-card-code { font-family:var(--fd); font-size:15px; font-weight:900; color:var(--y); letter-spacing:1px; text-align:center; }
  .cat-card-desc { font-size:10px; color:var(--dim); text-align:center; line-height:1.4; }
  .cat-card-specs { display:flex; gap:6px; flex-wrap:wrap; justify-content:center; }
  .cat-spec-pill { padding:3px 9px; border-radius:20px; font-size:10px; font-weight:700; background:var(--s2); border:1px solid var(--bd); color:var(--txt); }
  .cat-empty { text-align:center; padding:60px 20px; color:var(--dim); }

  /* ── CATALOG MODAL ───────────────────────────────────────────── */
  .cat-modal-bg {
    position:fixed; inset:0; z-index:800;
    background:rgba(0,0,0,.75); backdrop-filter:blur(4px);
    display:flex; align-items:center; justify-content:center;
    padding:16px;
    animation:fadeIn .15s ease;
  }
  @keyframes fadeIn { from{opacity:0} to{opacity:1} }
  .cat-modal {
    background:var(--s1); border:1.5px solid rgba(245,194,0,.2);
    border-radius:18px; width:100%; max-width:620px;
    max-height:90vh; display:flex; flex-direction:column;
    overflow:hidden;
    box-shadow:0 24px 80px rgba(0,0,0,.8), 0 0 0 1px rgba(245,194,0,.08);
    animation:modal-in .2s cubic-bezier(.34,1.56,.64,1) both;
  }
  @keyframes modal-in { from{opacity:0;transform:scale(.95) translateY(10px)} to{opacity:1;transform:none} }
  .cat-modal-hdr {
    display:flex; align-items:flex-start; gap:16px;
    padding:20px 20px 16px; border-bottom:1px solid rgba(255,255,255,.06);
    flex-shrink:0;
  }
  .cat-modal-close {
    background:rgba(255,255,255,.06); border:1px solid rgba(255,255,255,.1);
    color:var(--dim); border-radius:8px; width:32px; height:32px;
    cursor:pointer; font-size:14px; flex-shrink:0;
    display:flex; align-items:center; justify-content:center;
    transition:background .15s, color .15s;
  }
  .cat-modal-close:hover { background:rgba(245,194,0,.15); color:var(--y); }
  .cat-modal-body {
    overflow-y:auto; padding:16px 20px 24px;
    display:flex; flex-direction:column; gap:18px;
  }
  .cat-modal-section { display:flex; flex-direction:column; gap:10px; }
  .cat-modal-section-title {
    font-size:10px; font-weight:800; letter-spacing:2px;
    text-transform:uppercase; color:var(--mut);
    padding-bottom:6px; border-bottom:1px solid rgba(255,255,255,.06);
  }
  .cat-modal-specs-grid {
    display:grid; grid-template-columns:1fr 1fr; gap:8px;
  }
  @media(max-width:400px){ .cat-modal-specs-grid { grid-template-columns:1fr; } }
  .cat-modal-spec {
    background:rgba(255,255,255,.03); border:1px solid rgba(255,255,255,.06);
    border-radius:10px; padding:10px 12px;
    display:flex; flex-direction:column; gap:2px;
  }
  .cat-modal-spec-lbl { font-size:9px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:var(--dim); }
  .cat-modal-spec-val { font-size:15px; font-weight:900; color:var(--txt); font-family:var(--fd); }
  .foot { padding: 18px 20px; border-top: 1px solid var(--bd); text-align: center; color: var(--dim); font-size: 12px; }
  .foot b { color: var(--y); font-weight: 600; }

  /* ── MATCH FLASH ANIMATION ─────────────────────────────────────── */
  @keyframes match-flash {
    0%   { box-shadow: 0 0 0 0 rgba(245,194,0,0); }
    15%  { box-shadow: 0 0 0 10px rgba(245,194,0,0.55), 0 0 60px 20px rgba(245,194,0,0.25); }
    40%  { box-shadow: 0 0 0 22px rgba(245,194,0,0.15), 0 0 80px 30px rgba(245,194,0,0.12); }
    100% { box-shadow: 0 0 0 30px rgba(245,194,0,0), 0 0 0 0 rgba(245,194,0,0); }
  }
  @keyframes match-border {
    0%,100% { border-color: rgba(245,194,0,0.2); }
    20%     { border-color: rgba(245,194,0,0.95); }
    60%     { border-color: rgba(245,194,0,0.4); }
  }
  @keyframes match-scan {
    0%   { transform: translateY(-100%); opacity: 0; }
    10%  { opacity: 1; }
    90%  { opacity: 0.6; }
    100% { transform: translateY(100%); opacity: 0; }
  }
  .mres-card.match-flash {
    animation: mres-in .38s cubic-bezier(.22,1,.36,1) both,
               match-border .9s ease both;
  }
  .match-scan-line {
    position: absolute; left: 0; right: 0; height: 2px; pointer-events: none; z-index: 10;
    background: linear-gradient(90deg, transparent, rgba(245,194,0,0.9) 40%, rgba(255,255,255,0.6) 50%, rgba(245,194,0,0.9) 60%, transparent);
    animation: match-scan 0.7s ease-out .1s both;
  }
  .match-flash-overlay {
    position: absolute; inset: 0; pointer-events: none; z-index: 5;
    border-radius: 14px;
    animation: match-flash 1s ease-out both;
  }

  /* ── REVERSE SEARCH VIEW ───────────────────────────────────────── */
  @keyframes rev-in { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
  .rev-wrap { width:100%; flex:1; display:flex; flex-direction:column; position:relative; overflow-x:hidden; overflow-y:auto; }
  .rev-home { height:100dvh; overflow:hidden; }
  .rev-hero {
    position:relative; overflow:visible;
    padding: calc(58px + clamp(18px,3vh,36px)) 20px clamp(16px,3vh,32px);
    display:flex; flex-direction:column; align-items:center; text-align:center; flex-shrink:0;
  }
  .rev-tag {
    display:inline-flex; align-items:center; gap:5px;
    padding:4px 13px; margin-bottom:clamp(10px,2vh,18px);
    border-radius:100px; border:1px solid rgba(245,194,0,0.3); background:rgba(245,194,0,0.07);
    font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--y);
    animation: animD .45s ease both;
  }
  .rev-title {
    font-family:var(--fd); font-weight:900; text-transform:uppercase;
    font-size:clamp(26px,5vw,56px); line-height:0.93; letter-spacing:-.5px; position:relative;
    animation: animD .45s .07s ease both;
  }
  .rev-title .acc { color:var(--y); display:block; margin-top:3px; }

  /* code input */
  .rev-input-wrap { position:relative; display:flex; align-items:center; gap:10px; }
  .rev-input {
    flex:1; background:var(--s2); border:1.5px solid var(--bd); border-radius:12px;
    padding:14px 18px; color:var(--txt); font-family:var(--fd);
    font-size:18px; font-weight:900; letter-spacing:3px; text-transform:uppercase;
    outline:none; transition:border-color .2s, box-shadow .2s;
  }
  .rev-input::placeholder { color:var(--dim); font-weight:400; letter-spacing:1px; font-size:14px; font-family:var(--fb); text-transform:none; }
  .rev-input:focus { border-color:var(--y); box-shadow:0 0 0 3px var(--yg); }
  .rev-btn {
    padding:14px 20px; border-radius:12px; border:none; cursor:pointer;
    background:var(--y); color:#000; font-family:var(--fd); font-size:13px;
    font-weight:900; letter-spacing:1.5px; text-transform:uppercase;
    transition:all .16s; white-space:nowrap;
  }
  .rev-btn:hover:not(:disabled) { background:var(--y2); transform:translateY(-1px); box-shadow:0 5px 18px rgba(245,194,0,.35); }
  .rev-btn:disabled { background:var(--s3); color:var(--dim); cursor:not-allowed; }

  /* suggestion chips */
  .rev-chips { display:flex; flex-wrap:wrap; gap:6px; justify-content:center; margin-top:14px; }
  .rev-chip {
    padding:4px 12px; border-radius:20px; border:1px solid var(--bd);
    background:var(--s2); cursor:pointer; color:var(--mut);
    font-family:var(--fd); font-size:11px; font-weight:700; letter-spacing:1px;
    transition:all .14s;
  }
  .rev-chip:hover { border-color:var(--y); color:var(--y); background:rgba(245,194,0,0.07); }

  /* results list */
  .rev-results { margin-top:18px; animation:rev-in .35s ease both; }
  .rev-bat-header {
    display:flex; align-items:center; gap:12px; margin-bottom:14px;
    padding:14px 16px; border-radius:12px;
    background:linear-gradient(135deg, rgba(245,194,0,.1) 0%, rgba(245,194,0,.04) 100%);
    border:1px solid rgba(245,194,0,.25);
  }
  .rev-bat-code { font-family:var(--fd); font-size:26px; font-weight:900; color:var(--y); letter-spacing:2px; }
  .rev-bat-specs { display:flex; gap:8px; flex-wrap:wrap; margin-top:4px; }
  .rev-spec-pill {
    padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700;
    background:var(--s2); border:1px solid var(--bd); color:var(--txt);
  }
  .rev-moto-list { display:flex; flex-direction:column; gap:6px; }
  .rev-moto-item {
    display:flex; align-items:center; justify-content:space-between;
    padding:10px 14px; border-radius:10px;
    background:var(--s1); border:1px solid var(--bd);
    transition:border-color .14s, background .14s;
    animation:rev-in .3s ease both;
  }
  .rev-moto-item:hover { border-color:var(--by); background:rgba(245,194,0,.04); }
  .rev-moto-brand {
    font-size:9px; font-weight:800; letter-spacing:2px; text-transform:uppercase; color:var(--dim);
  }
  .rev-moto-model { font-size:14px; font-weight:700; color:var(--txt); margin-top:1px; }
  .rev-moto-year {
    font-size:12px; font-weight:700; color:var(--y);
    background:rgba(245,194,0,.1); border-radius:6px; padding:3px 9px; flex-shrink:0;
  }
  .rev-empty { padding:32px; text-align:center; }

  /* ── COMPARE VIEW ──────────────────────────────────────────────── */
  .cmp-wrap { width:100%; flex:1; display:flex; flex-direction:column; position:relative; overflow:auto; }
  .cmp-hero {
    position:relative; overflow:hidden;
    padding: calc(58px + clamp(18px,3vh,36px)) 20px clamp(12px,2vh,24px);
    display:flex; flex-direction:column; align-items:center; text-align:center; flex-shrink:0;
  }
  .cmp-title {
    font-family:var(--fd); font-weight:900; text-transform:uppercase;
    font-size:clamp(24px,4.5vw,52px); line-height:0.93; letter-spacing:-.5px;
    animation:animD .45s .07s ease both;
  }
  .cmp-title .acc { color:var(--y); display:block; margin-top:3px; }

  /* picker slots */
  .cmp-slots { display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px; }
  @media(max-width:500px){ .cmp-slots { grid-template-columns:1fr; } }
  .cmp-slot {
    background:var(--s2); border:1.5px dashed var(--bd); border-radius:12px;
    padding:12px 14px; display:flex; flex-direction:column; gap:8px;
    transition:border-color .2s;
  }
  .cmp-slot.filled { border-style:solid; border-color:rgba(245,194,0,.3); }
  .cmp-slot-label { font-size:10px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:var(--mut); }
  .cmp-slot-code {
    font-family:var(--fd); font-size:20px; font-weight:900; color:var(--y); letter-spacing:2px;
    display:flex; align-items:center; justify-content:space-between;
  }
  .cmp-clear-btn { background:none; border:none; color:var(--dim); cursor:pointer; font-size:13px; padding:2px 5px; border-radius:4px; transition:color .12s; }
  .cmp-clear-btn:hover { color:var(--y); }

  /* dropdown inside slot */
  .cmp-select {
    width:100%; background:var(--s1); border:1px solid var(--bd); border-radius:8px;
    padding:9px 12px; color:var(--txt); font-family:var(--fb); font-size:13px;
    outline:none; cursor:pointer; transition:border-color .15s;
  }
  .cmp-select:focus { border-color:var(--y); }

  /* VS divider */
  .cmp-vs {
    display:flex; align-items:center; justify-content:center;
    font-family:var(--fd); font-size:22px; font-weight:900; color:rgba(245,194,0,.35);
    letter-spacing:2px;
  }

  /* comparison table */
  .cmp-table { margin-top:18px; border-radius:14px; overflow:hidden; border:1px solid var(--bd); animation:rev-in .35s ease both; }
  .cmp-row {
    display:grid; grid-template-columns:1fr 1fr 1fr;
    border-bottom:1px solid rgba(255,255,255,.04);
  }
  .cmp-row:last-child { border-bottom:none; }
  .cmp-row.header { background:rgba(245,194,0,.07); }
  .cmp-cell {
    padding:11px 14px; font-size:13px; display:flex; align-items:center;
    border-right:1px solid rgba(255,255,255,.04);
  }
  .cmp-cell:last-child { border-right:none; }
  .cmp-cell.lbl { font-size:10px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; color:var(--mut); }
  .cmp-cell.win { color:var(--y); font-weight:800; }
  .cmp-cell.lose { color:var(--dim); }
  .cmp-cell.same { color:var(--txt); }
  .cmp-cell.code-cell { font-family:var(--fd); font-weight:900; font-size:15px; color:var(--y); letter-spacing:1px; }
  .cmp-win-badge {
    display:inline-flex; align-items:center; gap:4px;
    font-size:9px; font-weight:800; letter-spacing:1.5px; text-transform:uppercase;
    padding:2px 7px; border-radius:20px; background:rgba(245,194,0,.15); color:var(--y);
    margin-left:6px; flex-shrink:0;
  }
  .cmp-diff {
    font-size:10px; color:var(--grn); font-weight:700; margin-left:5px;
  }
  .cmp-type-badge {
    padding:3px 10px; border-radius:20px; font-size:11px; font-weight:700;
    background:var(--s2); border:1px solid var(--bd); color:var(--txt);
  }
  .cmp-type-badge.lithium { background:rgba(100,180,255,.1); border-color:rgba(100,180,255,.3); color:#64b4ff; }
  .cmp-type-badge.agm     { background:rgba(245,194,0,.1);   border-color:rgba(245,194,0,.3);   color:var(--y); }
  .cmp-type-badge.gel     { background:rgba(100,255,180,.1); border-color:rgba(100,255,180,.3); color:#64ffb4; }

  /* ── MOBILE RESPONSIVE ──────────────────────────────────────── */
  @media (max-width: 480px) {
    /* Header */
    .hdr { height: 54px; padding: 0 14px; background: linear-gradient(180deg, rgba(8,8,8,0.78) 0%, transparent 100%); }
    .tab { padding: 5px 8px; font-size: 9px; }
    .logo-text { font-size: 16px; }
    .nvbtn { padding: 5px 10px; font-size: 10px; }

    /* Hero */
    .hero { padding: calc(54px + 14px) 16px 14px; }
    .hero-tag { font-size: 9px; padding: 3px 10px; margin-bottom: 10px; }
    .hero-title { font-size: clamp(26px, 9vw, 38px); }
    /* hero-sub removed */

    /* Search card */
    .swrap { padding: 0 12px 16px; }
    .scard { padding: 14px 12px; border-radius: 12px; }
    .sgrid { grid-template-columns: 1fr; gap: 8px; margin-bottom: 8px; }
    .slbl { font-size: 9px; letter-spacing: 1.5px; }

    /* Inputs touch-friendly */
    .ac-input, .ssel { padding: 12px 14px; font-size: 15px; border-radius: 8px; }
    .ssel { padding: 12px 36px 12px 14px; }
    .gobtn { padding: 14px; font-size: 16px; border-radius: 10px; }

    /* Result card */
    .res-body { flex-direction: column; padding: 14px; gap: 12px; }
    .res2-img-col { border-right: none; border-bottom: 1px solid rgba(245,194,0,.08); flex-direction: row; padding: 12px 14px; }

    /* Footer */
    .foot { padding: 12px 16px; font-size: 11px; }
  }

  @media (max-width: 360px) {
    .hero-title { font-size: 24px; }
    .scard { padding: 12px 10px; }
  }

  /* Landscape mobile */
  @media (max-height: 600px) and (orientation: landscape) {
    .hero { padding: calc(54px + 8px) 20px 8px; }
    .hero-tag { margin-bottom: 6px; }
    .hero-title { font-size: clamp(20px, 5vw, 32px); }
    /* hero-sub removed */
    .scard { padding: 12px 16px; }
    .sgrid { gap: 6px; margin-bottom: 8px; }
    .gobtn { padding: 10px; }
    .foot { display: none; }
  }
`;

/* ─── CLOUD ─────────────────────────────────────────────────────────── */
// ── SHA-1 (necessário para assinar upload Cloudinary) ────────────────────────
async function sha1Hex(str) {
  if (typeof crypto !== "undefined" && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,"0")).join("");
  }
  function rotl(n,s){ return (n<<s)|(n>>>(32-s)); }
  function tohex(n){ return ("0000000"+n.toString(16)).slice(-8); }
  const msg = unescape(encodeURIComponent(str));
  const bytes = Array.from({length:msg.length}, (_,i) => msg.charCodeAt(i));
  bytes.push(0x80);
  while(bytes.length % 64 !== 56) bytes.push(0);
  const bits = msg.length * 8;
  bytes.push(0,0,0,0,(bits>>>24)&0xff,(bits>>>16)&0xff,(bits>>>8)&0xff,bits&0xff);
  let [h0,h1,h2,h3,h4] = [0x67452301,0xEFCDAB89,0x98BADCFE,0x10325476,0xC3D2E1F0];
  for(let i=0;i<bytes.length;i+=64){
    const w=[];
    for(let j=0;j<16;j++) w[j]=(bytes[i+j*4]<<24)|(bytes[i+j*4+1]<<16)|(bytes[i+j*4+2]<<8)|bytes[i+j*4+3];
    for(let j=16;j<80;j++) w[j]=rotl(w[j-3]^w[j-8]^w[j-14]^w[j-16],1);
    let [a,b,c,d,e]=[h0,h1,h2,h3,h4];
    for(let j=0;j<80;j++){
      let f,k;
      if(j<20){f=(b&c)|((~b)&d);k=0x5A827999;}
      else if(j<40){f=b^c^d;k=0x6ED9EBA1;}
      else if(j<60){f=(b&c)|(b&d)|(c&d);k=0x8F1BBCDC;}
      else{f=b^c^d;k=0xCA62C1D6;}
      const tmp=(rotl(a,5)+f+e+k+w[j])>>>0;
      e=d;d=c;c=rotl(b,30);b=a;a=tmp;
    }
    h0=(h0+a)>>>0;h1=(h1+b)>>>0;h2=(h2+c)>>>0;h3=(h3+d)>>>0;h4=(h4+e)>>>0;
  }
  return tohex(h0)+tohex(h1)+tohex(h2)+tohex(h3)+tohex(h4);
}

function compressImage(file, maxPx = 600, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      let { width: w, height: h } = img;
      if (w > maxPx || h > maxPx) {
        if (w > h) { h = Math.round(h * maxPx / w); w = maxPx; }
        else       { w = Math.round(w * maxPx / h); h = maxPx; }
      }
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Falha ao comprimir")), "image/jpeg", quality);
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("Erro ao carregar imagem")); };
    img.src = url;
  });
}

async function uploadImage(file, folder = "motobatt") {
  const blob = await compressImage(file);

  // Tenta Cloudinary (funciona em HTTPS/Netlify)
  try {
    const ts     = Math.round(Date.now() / 1000);
    const sigStr = `folder=${folder}&timestamp=${ts}${CLOUD_SECRET}`;
    const sig    = await sha1Hex(sigStr);
    const fd     = new FormData();
    fd.append("file",      blob, "image.jpg");
    fd.append("api_key",   CLOUD_KEY);
    fd.append("timestamp", String(ts));
    fd.append("folder",    folder);
    fd.append("signature", sig);
    const r = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
      method: "POST", body: fd,
    });
    if (r.ok) {
      const data = await r.json();
      console.log("uploadImage ✅ Cloudinary:", data.secure_url);
      return data.secure_url;
    }
    const errBody = await r.json().catch(() => ({}));
    console.warn("Cloudinary erro:", r.status, errBody);
  } catch (e) {
    console.warn("Cloudinary indisponível (HTTP local), usando base64:", e.message);
  }

  // Fallback silencioso: base64 (funciona em HTTP local para testar)
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload  = () => { resolve(reader.result); };
    reader.onerror = () => reject(new Error("Erro ao ler arquivo"));
    reader.readAsDataURL(blob);
  });
}


async function fetchCloud() {
  try {
    const r = await fetch(BIN_URL + "/latest", { headers: { "X-Master-Key": MASTER_KEY } });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const rec = (await r.json()).record;
    const batMap = {};
    (rec.batteries || []).forEach(b => { if (b.code) batMap[b.code.toUpperCase()] = b.id; });
    const compatibility = rec.compat2
      ? rec.compat2.map((it, i) => {
          const rawId = it[3] || "";
          const batteryId = /^b\d+$/.test(rawId) ? rawId : (batMap[rawId.toUpperCase()] || "");
          return { id:"c"+i, brand:it[0]||"", model:it[1]||"", year:it[2]||"", batteryId };
        })
      : (rec.compatibility || []).map(it => {
          if (it.batteryId) return it;
          const code = (it.battery_code || it.code || "").toUpperCase();
          return { ...it, batteryId: batMap[code] || "" };
        });
    // Fetch dealers from separate bin (if exists), fallback to main bin for legacy
    const dealersCloud = await fetchDealers();
    const dealers = dealersCloud.length > 0 ? dealersCloud : (rec.dealers || []);
    const data = {
      batteries:     rec.batteries    || [],
      dealers,
      _logo:         rec._logo        || "",
      compatibility,
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
    return data;
  } catch (e) {
    console.warn("JSONBin offline:", e.message);
    return null;
  }
}

/* ── Dealers bin: criado automaticamente, ID salvo no localStorage ── */
async function getDealersBinId() {
  try {
    const saved = localStorage.getItem(DEALERS_BIN_KEY);
    if (saved) return saved;
    // Create new bin for dealers
    const r = await fetch("https://api.jsonbin.io/v3/b", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Master-Key": MASTER_KEY, "X-Bin-Name": "motobatt-dealers", "X-Bin-Private": "false" },
      body: JSON.stringify({ dealers: [] }),
    });
    if (!r.ok) return null;
    const j = await r.json();
    const id = j.metadata?.id;
    if (id) { localStorage.setItem(DEALERS_BIN_KEY, id); }
    return id || null;
  } catch { return null; }
}

async function publishDealers(dealers, attempt = 1) {
  try {
    const binId = await getDealersBinId();
    if (!binId) { console.warn("publishDealers: sem binId"); return false; }
    const r = await fetch(`https://api.jsonbin.io/v3/b/${binId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Master-Key": MASTER_KEY },
      body: JSON.stringify({ dealers }),
    });
    if (r.status === 429 && attempt <= 3) {
      await new Promise(res => setTimeout(res, attempt * 2000));
      return publishDealers(dealers, attempt + 1);
    }
    if (!r.ok) { console.error("publishDealers error:", r.status); return false; }
    console.log(`publishDealers: ✅ ${dealers.length} dealers salvos`);
    return true;
  } catch (e) { console.warn("publishDealers:", e.message); return false; }
}

async function fetchDealers() {
  try {
    const binId = localStorage.getItem(DEALERS_BIN_KEY);
    if (!binId) return [];
    const r = await fetch(`https://api.jsonbin.io/v3/b/${binId}/latest`, {
      headers: { "X-Master-Key": MASTER_KEY }
    });
    if (!r.ok) return [];
    const j = await r.json();
    return j.record?.dealers || [];
  } catch { return []; }
}

async function publishCloud(data, attempt = 1) {
  try {
    const compat2 = (data.compatibility || []).map(it => [it.brand||"", it.model||"", it.year||"", it.batteryId||""]);
    const payload = {
      batteries: (data.batteries || []).map(b => ({
        id:b.id, code:b.code, voltage:b.voltage, ah:b.ah, cca:b.cca,
        type:b.type, description:b.description,
        image: b.image?.startsWith("http") ? b.image : "",
        weight: b.weight || "", dims: b.dims || "", spacer: b.spacer || "",
        terminals: b.terminals || 0, replaces: b.replaces || "",
      })),
      compat2,
      _logo: data._logo || "",
    };
    const body = JSON.stringify(payload);
    const kb = (body.length / 1024).toFixed(0);
    console.log(`publishCloud [attempt ${attempt}]: ${kb}KB — batteries:${payload.batteries.length} compat:${payload.compat2.length}`);
    if (body.length / 1024 > 490) {
      console.warn("publishCloud: payload muito grande", kb + "KB");
      return false;
    }
    const r = await fetch(BIN_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Master-Key": MASTER_KEY },
      body,
    });
    if (r.status === 429 && attempt <= 3) {
      const wait = attempt * 2000;
      console.warn(`publishCloud: rate limit, retry ${attempt}/3 em ${wait}ms`);
      await new Promise(res => setTimeout(res, wait));
      return publishCloud(data, attempt + 1);
    }
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      console.error("publishCloud ERRO:", r.status, JSON.stringify(err));
      return false;
    }
    console.log(`publishCloud: ✅ JSONBin salvo`);
    return true;
  } catch (e) {
    console.warn("publishCloud exception:", e.message);
    return false;
  }
}

async function syncData(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
  // Save dealers to separate bin (smaller payload), main bin without dealers
  const [mainOk, dealersOk] = await Promise.all([
    publishCloud(data),
    data.dealers?.length > 0 ? publishDealers(data.dealers) : Promise.resolve(true),
  ]);
  if (!mainOk) return false;
  if (!dealersOk) console.warn("syncData: dealers bin falhou, mas main bin ok");
  return mainOk;
}

async function loadData() {
  const cloud = await fetchCloud();
  if (cloud) return cloud;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      d.dealers       || (d.dealers       = []);
      d.batteries     || (d.batteries     = []);
      d.compatibility || (d.compatibility = []);
      return d;
    }
  } catch {}
  return DEFAULT_DATA;
}

function getAuth()   { try { const p = JSON.parse(localStorage.getItem(AUTH_KEY)); if (p?.user) return p; } catch {} return { user:"admin", pass:"Extend10253@" }; }
function saveAuth(p) { try { localStorage.setItem(AUTH_KEY, JSON.stringify(p)); } catch {} }
function brandAbbr(b){ return b.split(/[\s\-]+/).map(w => w[0] || "").join("").slice(0,2).toUpperCase(); }

/* ─── ICONS ─────────────────────────────────────────────────────────── */
const SearchIcon   = ({ size=18, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" {...p}>
    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
  </svg>
);
const ZapIcon      = ({ size=20, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13 2L4.09 12.97H11L10 22L20.09 11H13Z"/>
  </svg>
);
const SettingsIcon = ({ size=16, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);
const TrashIcon    = ({ size=14, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/>
  </svg>
);
const MapPinIcon   = ({ size=14, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

/* ─── BRAND LOGO ────────────────────────────────────────────────────── */
function BrandLogo({ brand, size = 28 }) {
  const color = BRAND_COLORS[brand] || "#666";
  return (
    <div style={{
      width:size, height:size, borderRadius:6, flexShrink:0,
      background:`${color}22`, border:`1px solid ${color}44`,
      display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden",
    }}>
      <span style={{ fontSize:size*.36, fontWeight:900, color, fontFamily:"var(--fd)", letterSpacing:"-0.5px" }}>
        {brandAbbr(brand)}
      </span>
    </div>
  );
}

/* ─── TYPE BADGE ────────────────────────────────────────────────────── */
function TypeBadge({ type }) {
  const cls = type?.toLowerCase().includes("lith") ? "lithium"
            : type?.toLowerCase().includes("gel")  ? "gel"
            : "agm";
  return <span className={`cmp-type ${cls}`}>{type?.toUpperCase()}</span>;
}

/* ─── HIGHLIGHT ─────────────────────────────────────────────────────── */
function Highlight({ text, query }) {
  if (!query?.trim()) return <>{text}</>;
  const parts = query.trim().split(/\s+/).filter(Boolean);
  const rx    = new RegExp(`(${parts.map(p => p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|")})`, "gi");
  return <>
    {text.split(rx).map((p, i) =>
      rx.test(p)
        ? <mark key={i} style={{ background:"rgba(245,194,0,.35)", color:"var(--y)", borderRadius:2, padding:"0 1px" }}>{p}</mark>
        : p
    )}
  </>;
}

/* ─── ORBS BG (shared) ──────────────────────────────────────────────── */
function OrbsBg() {
  return (
    <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
      <div className="hero-orb ho1" style={{ width:500, height:500, top:"-10vh", left:"2%" }}/>
      <div className="hero-orb ho2" style={{ width:320, height:320, top:"10vh",  right:"3%" }}/>
      <div className="hero-orb ho1" style={{ width:280, height:280, top:"45vh",  left:"38%",  animationDelay:"2s" }}/>
      <div className="hero-orb ho2" style={{ width:200, height:200, top:"65vh",  left:"1%",   animationDelay:"4s" }}/>
      <div className="hero-orb ho1" style={{ width:220, height:220, top:"55vh",  right:"2%",  animationDelay:"1.5s" }}/>
      {[{left:"5%",top:"80vh"},{left:"18%",top:"30vh"},{left:"33%",top:"60vh"},{left:"55%",top:"25vh"},{left:"75%",top:"70vh"},{left:"88%",top:"45vh",animationDelay:"1.1s"}].map((s,i)=>(
        <div key={i} className={`hero-particle hp${(i%5)+1}`} style={s}/>
      ))}
      {[{left:"8%",top:"20vh",delay:"0s",size:10,rot:-20},{left:"92%",top:"35vh",delay:"1.4s",size:8,rot:15},{left:"3%",top:"55vh",delay:"2.8s",size:12,rot:-10},{left:"96%",top:"70vh",delay:"0.7s",size:7,rot:25},{left:"45%",top:"88vh",delay:"3.5s",size:9,rot:-30},{left:"75%",top:"12vh",delay:"2.1s",size:11,rot:10}].map((b,i)=>(
        <svg key={i} className="energy-bolt" viewBox="0 0 24 24" style={{ position:"absolute", left:b.left, top:b.top, width:b.size, height:b.size, opacity:0, animationDelay:b.delay, transform:`rotate(${b.rot}deg)` }}>
          <path d="M13 2L4.09 12.97H11L10 22L20.09 11H13Z" fill="#F5C200"/>
        </svg>
      ))}
    </div>
  );
}

/* ─── DEALER MODAL ──────────────────────────────────────────────────── */
function DealerModal({ dealers, onClose }) {
  const [uf, setUf]       = useState("");
  const [city, setCity]   = useState("");
  const [results, setResults] = useState(null);

  const ufs    = [...new Set(dealers.map(d => d.uf).filter(Boolean))].sort();
  const cities = uf ? [...new Set(dealers.filter(d => d.uf === uf).map(d => d.cidade).filter(Boolean))].sort() : [];

  function selectUf(v)   { setUf(v); setCity(""); setResults(null); }
  function selectCity(v) {
    setCity(v);
    if (v && uf) setResults(dealers.filter(d => d.uf === uf && d.cidade === v));
    else setResults(null);
  }

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.85)", zIndex:9000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"rgb(22,22,24)", border:"1px solid rgba(255,255,255,0.12)", borderRadius:16, width:"100%", maxWidth:560, maxHeight:"85vh", display:"flex", flexDirection:"column", boxShadow:"0 20px 80px rgba(0,0,0,.85), 0 0 0 1px rgba(255,255,255,0.06)" }}>
        <div style={{ padding:"20px 24px 16px", borderBottom:"1px solid var(--bd)", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ fontFamily:"var(--fb)", fontWeight:800, fontSize:16, color:"var(--y)" }}>📍 Revenda Mais Próxima</div>
            <div style={{ fontSize:12, color:"var(--mut)", marginTop:2 }}>Selecione seu estado e cidade</div>
          </div>
          <button onClick={onClose} style={{ background:"none", border:"none", color:"var(--mut)", cursor:"pointer", fontSize:20 }}>✕</button>
        </div>
        <div style={{ padding:"16px 24px", borderBottom:"1px solid var(--bd)", display:"flex", gap:12, flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:130 }}>
            <label style={{ display:"block", fontSize:11, color:"var(--mut)", fontFamily:"var(--fb)", fontWeight:700, letterSpacing:1, marginBottom:5, textTransform:"uppercase" }}>Estado</label>
            <select className="fsel" style={{ width:"100%" }} value={uf} onChange={e => selectUf(e.target.value)}>
              <option value="">Selecione...</option>
              {ufs.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div style={{ flex:2, minWidth:180 }}>
            <label style={{ display:"block", fontSize:11, color:"var(--mut)", fontFamily:"var(--fb)", fontWeight:700, letterSpacing:1, marginBottom:5, textTransform:"uppercase" }}>Cidade</label>
            <select className="fsel" style={{ width:"100%" }} value={city} onChange={e => selectCity(e.target.value)} disabled={!uf}>
              <option value="">{uf ? "Selecione..." : "Primeiro selecione o estado"}</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div style={{ overflowY:"auto", flex:1, padding:"12px 24px 20px" }}>
          {results === null && <div style={{ textAlign:"center", color:"var(--dim)", padding:"32px 0", fontSize:13 }}>{uf ? "Agora selecione a cidade" : "Selecione um estado para começar"}</div>}
          {results !== null && results.length === 0 && (
            <div style={{ textAlign:"center", color:"var(--dim)", padding:"32px 0" }}>
              <div style={{ fontSize:28, marginBottom:8 }}>🔍</div>
              <div style={{ fontSize:14 }}>Nenhuma revenda encontrada em {city} — {uf}.</div>
            </div>
          )}
          {results?.map((d, i) => (
            <div key={i} style={{ padding:"14px 16px", marginBottom:10, borderRadius:10, background:"var(--s2)", border:"1px solid var(--bd)" }}>
              <div style={{ fontFamily:"var(--fb)", fontWeight:700, fontSize:14, color:"var(--y)", marginBottom:4 }}>{d.nome || d.nome_revenda || "Revenda"}</div>
              <div style={{ fontSize:12, color:"var(--txt)", lineHeight:1.6 }}>{d.rua}{d.numero ? `, ${d.numero}` : ""}{d.bairro ? ` · ${d.bairro}` : ""}</div>
              <div style={{ fontSize:12, color:"var(--mut)", marginTop:2 }}>{d.cidade}{d.uf ? ` — ${d.uf}` : ""}{d.cep ? ` · CEP ${d.cep}` : ""}</div>
              {d.telefone && (
                <a href={`tel:${d.telefone.replace(/\D/g,"")}`} style={{ display:"inline-flex", alignItems:"center", gap:6, marginTop:8, padding:"5px 12px", borderRadius:6, background:"rgba(245,194,0,.12)", color:"var(--y)", fontFamily:"var(--fb)", fontSize:12, fontWeight:700, textDecoration:"none" }}>
                  📞 {d.telefone}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── SEARCH VIEW ────────────────────────────────────────────────────── */
function SearchView({ data }) {
  const [query,     setQuery]     = useState("");
  const [open,      setOpen]      = useState(false);
  const [selected,  setSelected]  = useState(null);
  const [result,    setResult]    = useState(null);
  const [showDealer,setShowDealer]= useState(false);
  const [flash,     setFlash]     = useState(false);
  const [phase,     setPhase]     = useState("form"); // form | result

  const inputRef = useRef(null);
  const wrapRef  = useRef(null);

  // ── Detect battery code ─────────────────────────────────────────
  function looksLikeBattery(q) {
    return /^(MB|MTX|MTZ|MBTX|MBTZ|MBT|MLX|MLT|MPLX|YTX|YTZ|YB|CT|GT)/i.test(q.trim());
  }

  // ── Options ─────────────────────────────────────────────────────
  const allMotoOptions = useMemo(() => {
    const seen = new Set();
    return data.compatibility
      .map(c => ({ brand:c.brand, model:c.model, year:c.year,
                   label:`${c.brand} ${c.model}${c.year ? " "+c.year : ""}` }))
      .filter(o => { const k=`${o.brand}|${o.model}|${o.year}`; if(seen.has(k)) return false; seen.add(k); return true; })
      .sort((a,b) => a.label.localeCompare(b.label));
  }, [data.compatibility]);

  const allBatteryCodes = useMemo(() =>
    [...new Set(data.batteries.map(b => b.code))].sort()
  , [data.batteries]);

  // ── Detect mode ─────────────────────────────────────────────────
  const isBatteryMode = useMemo(() => looksLikeBattery(query), [query]);

  // ── Suggestions ─────────────────────────────────────────────────
  const suggestions = useMemo(() => {
    const q = query.trim().toUpperCase();
    if (!q) return { type:"moto", items: allMotoOptions.slice(0, 40) };
    if (isBatteryMode) {
      const items = allBatteryCodes
        .filter(c => c.toUpperCase().includes(q))
        .map(c => ({ code:c, battery: data.batteries.find(b => b.code===c) }))
        .slice(0, 15);
      return { type:"battery", items };
    }
    const words = q.split(/\s+/).filter(Boolean);
    const items = allMotoOptions
      .filter(o => words.every(w => o.label.toUpperCase().includes(w)))
      .slice(0, 60);
    return { type:"moto", items };
  }, [query, isBatteryMode, allMotoOptions, allBatteryCodes, data.batteries]);

  const grouped = useMemo(() => {
    if (suggestions.type !== "moto") return {};
    const g = {};
    suggestions.items.forEach(o => { g[o.brand]||(g[o.brand]=[]); g[o.brand].push(o); });
    return g;
  }, [suggestions]);
  const groupedBrands = Object.keys(grouped).sort();

  useEffect(() => {
    const fn = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  // ── Choose moto ─────────────────────────────────────────────────
  function chooseMoto(opt) {
    setOpen(false);
    setQuery(opt.label);
    const compat = data.compatibility.find(c => c.brand===opt.brand && c.model===opt.model && c.year===opt.year);
    const bat    = compat ? data.batteries.find(b => b.id===compat.batteryId) : null;

    setResult({ type:"moto", found:!!bat, battery:bat });
    setPhase("result");
    // Delay flash so the card is in DOM before animation starts
    setTimeout(() => { setFlash(true); setTimeout(() => setFlash(false), 700); }, 80);
  }

  // ── Choose battery ───────────────────────────────────────────────
  function chooseBattery(code) {
    setOpen(false);
    setQuery(code);
    const bat = data.batteries.find(b => b.code.toUpperCase()===code.toUpperCase());
    if (!bat) { setResult({ type:"battery", found:false }); setPhase("result"); return; }
    const motos = data.compatibility
      .filter(r => r.batteryId===bat.id)
      .map(r => ({ brand:r.brand, model:r.model, year:r.year }))
      .sort((a,b) => a.brand.localeCompare(b.brand)||a.model.localeCompare(b.model));
    setResult({ type:"battery", found:true, battery:bat, motos });
    setPhase("result");
  }

  function handleSubmit() {
    const q = query.trim();
    if (!q) return;
    if (isBatteryMode) {
      chooseBattery(q);
    } else {
      const exact = allMotoOptions.find(o => o.label.toUpperCase()===q.toUpperCase());
      if (exact) { chooseMoto(exact); return; }
      if (suggestions.items.length > 0) chooseMoto(suggestions.items[0]);
    }
  }

  function reset() {
    setQuery(""); setResult(null); setSelected(null); setPhase("form");
    setTimeout(() => inputRef.current?.focus(), 50);
  }

  const TYPE_COLORS = { AGM:"#F5C200", GEL:"#4FC3F7", LITHIUM:"#69F0AE" };

  // Placeholder based on detected mode
  const placeholder = isBatteryMode
    ? "Ex: MBTX9U, MTX5L, MB7BB..."
    : "Ex: Honda CB 300, Yamaha MT-07...";

  return (
    <div className="sv-wrap">
      <OrbsBg/>

      {/* ── HERO / FORM ── */}
      {phase === "form" && (
        <div className="sv-hero">
          <div className="hero-bg"/><div className="hero-grid"/>
          <div className="hero-tag">🔍 Encontre sua bateria</div>
          <h1 className="hero-title">
            Busque por<br/><span className="acc">moto ou bateria</span>
          </h1>
          <p style={{ fontSize:13, color:"var(--mut)", marginBottom:24, maxWidth:460, position:"relative", zIndex:1 }}>
            Digite o modelo da moto <em>ou</em> o código da bateria
          </p>

          <div ref={wrapRef} style={{ position:"relative", width:"100%", maxWidth:520, zIndex:10 }}>
            <div className="sv-input-wrap">
              <SearchIcon size={16} style={{ position:"absolute", left:14, color:"var(--dim)", pointerEvents:"none", flexShrink:0 }}/>
              <input
                ref={inputRef}
                className="sv-input"
                placeholder={placeholder}
                value={query}
                onChange={e => { setQuery(e.target.value); setOpen(true); }}
                onFocus={() => { if (query.trim()) setOpen(true); }}
                onKeyDown={e => { if(e.key==="Enter") handleSubmit(); if(e.key==="Escape") setOpen(false); }}
              />
              {query && (
                <button onClick={reset}
                  style={{ position:"absolute", right:12, background:"none", border:"none",
                           color:"var(--mut)", cursor:"pointer", fontSize:16, padding:4, lineHeight:1 }}>✕</button>
              )}
            </div>

            {/* Dropdown */}
            {open && (
              <div className="sv-dropdown">
                {/* Battery suggestions */}
                {suggestions.type === "battery" && suggestions.items.length > 0 && (
                  <>
                    <div className="sv-drop-hdr">🔋 Baterias</div>
                    {suggestions.items.map(({ code, battery }) => (
                      <div key={code} className="sv-drop-item" onClick={() => chooseBattery(code)}
                        style={{ justifyContent:"space-between" }}>
                        <span style={{ fontFamily:"var(--fd)", fontWeight:700, color:"var(--y)" }}>{code}</span>
                        {battery && (
                          <span style={{ fontSize:10, color:"var(--mut)" }}>
                            {battery.ah}Ah · {battery.cca}CCA ·{" "}
                            <span style={{ color:TYPE_COLORS[battery.type]||"var(--mut)" }}>{battery.type}</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </>
                )}

                {/* Moto suggestions */}
                {suggestions.type === "moto" && groupedBrands.map(brand => (
                  <div key={brand}>
                    <div className="sv-drop-hdr" style={{ display:"flex", alignItems:"center", gap:6 }}>
                      <BrandLogo brand={brand} size={13}/> {brand}
                      <span style={{ marginLeft:"auto", fontWeight:400, opacity:.5 }}>{grouped[brand].length}</span>
                    </div>
                    {grouped[brand].map((opt,i) => (
                      <div key={i} className="sv-drop-item" onClick={() => chooseMoto(opt)}>
                        <span>{opt.model}</span>
                        {opt.year && <span style={{ fontSize:11, color:"var(--mut)", marginLeft:"auto" }}>{opt.year}</span>}
                      </div>
                    ))}
                  </div>
                ))}

                {query.trim() && suggestions.items.length === 0 && (
                  <div style={{ padding:"14px 16px", color:"var(--mut)", fontSize:12, textAlign:"center" }}>
                    Nenhum resultado para "<strong style={{color:"var(--txt)"}}>{query}</strong>"
                  </div>
                )}
              </div>
            )}
          </div>

        </div>
      )}

      {/* ── RESULT: MOTO → BATTERY ── */}
      {phase === "result" && result?.type === "moto" && (
        <div style={{ width:"100%", paddingTop: "clamp(32px,5vh,56px)", paddingBottom: 48 }}>
          {/* Mini search recap */}
          <div style={{ padding:"0 20px 16px", maxWidth:560, margin:"0 auto", display:"flex", gap:8, alignItems:"center" }}>
            <div style={{ flex:1, background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:10,
                          padding:"9px 14px", fontSize:13, color:"var(--txt)", display:"flex", alignItems:"center", gap:8,
                          overflow:"hidden" }}>
              <span style={{ opacity:.5 }}>🏍</span>
              <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{query}</span>
            </div>
            <button onClick={reset}
              style={{ flexShrink:0, background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:10,
                       color:"var(--mut)", cursor:"pointer", padding:"9px 14px", fontSize:12,
                       fontWeight:700, fontFamily:"var(--fb)", display:"flex", alignItems:"center", gap:5 }}>
              ✕ Limpar
            </button>
          </div>

          <div className="sv-result">
            {result.found ? (
              <>
                <div className={`res2-card${flash ? " res2-matched" : ""}`}>
                  {flash && <><div className="res2-flash-overlay"/><div className="res2-scan-line" style={{top:0}}/></>}
                  <div className="res2-blob"/>
                  {result.battery?.image
                    ? <img src={result.battery.image} alt={result.battery.code}
                        style={{ width:90, height:90, objectFit:"contain", position:"relative", zIndex:1, flexShrink:0 }}/>
                    : <div style={{ width:90, height:90, borderRadius:12, background:"var(--s3)", border:"1px solid var(--bd)",
                                    display:"flex", alignItems:"center", justifyContent:"center",
                                    fontSize:30, position:"relative", zIndex:1, flexShrink:0 }}>🔋</div>
                  }
                  <div className="res2-info">
                    <div style={{ fontSize:9, fontWeight:800, letterSpacing:2, textTransform:"uppercase",
                                  color:TYPE_COLORS[result.battery?.type]||"#F5C200", marginBottom:3 }}>
                      {result.battery?.type}
                    </div>
                    <div style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:900, color:"var(--txt)", lineHeight:1 }}>
                      {result.battery?.code}
                    </div>
                    {/* Specs top row: Ah / CCA / V */}
                    <div className="res2-specs">
                      {[["Ah",result.battery?.ah],["CCA",result.battery?.cca],["V",result.battery?.voltage]]
                        .filter(([,v])=>v)
                        .map(([l,v]) => (
                          <div key={l} className="res2-spec">
                            <div className="res2-spec-val">{v}</div>
                            <div className="res2-spec-lbl">{l}</div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Full specs table */}
                {(() => {
                  const bat = result.battery;
                  const rows = [
                    ["Voltagem",             bat?.voltage ? `${bat.voltage}V` : null],
                    ["CCA",                  bat?.cca],
                    ["Capacidade",           bat?.ah ? `${bat.ah} Ah` : null],
                    ["Peso",                 bat?.weight],
                    ["Comp × Larg × Alt",    bat?.dims],
                    ["Terminais",            bat?.terminals],
                    ["Espaçador",            bat?.spacer],
                    ["Substitui",            bat?.replaces],
                  ].filter(([,v]) => v != null && v !== "");
                  if (!rows.length) return null;
                  return (
                    <div style={{ width:"100%", background:"var(--s1)", border:"1px solid var(--bd)", borderRadius:14, overflow:"hidden", marginBottom:4 }}>
                      <div style={{ padding:"10px 16px", borderBottom:"1px solid var(--bd)", display:"flex", alignItems:"center", gap:8 }}>
                        <span style={{ fontSize:11, color:"var(--y)" }}>⚡</span>
                        <span style={{ fontSize:10, fontWeight:800, letterSpacing:2, textTransform:"uppercase", color:"var(--mut)" }}>Especificações Técnicas</span>
                      </div>
                      {rows.map(([label, val], i) => (
                        <div key={label} style={{
                          display:"grid", gridTemplateColumns:"1fr 1.4fr",
                          padding:"9px 16px",
                          borderBottom: i < rows.length-1 ? "1px solid rgba(255,255,255,.04)" : "none",
                          background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,.015)"
                        }}>
                          <span style={{ fontSize:12, color:"var(--mut)", fontWeight:500 }}>{label}</span>
                          <span style={{ fontSize:12, color:"var(--txt)", fontWeight:600, wordBreak:"break-word" }}>{val}</span>
                        </div>
                      ))}
                    </div>
                  );
                })()}

                <div style={{ display:"flex", gap:10, flexWrap:"wrap", justifyContent:"center" }}>
                  <button className="res-cta" onClick={() => setShowDealer(true)}>📍 Revendas próximas</button>
                  <button className="res-cta" style={{ background:"rgba(255,255,255,.06)", color:"var(--txt)" }} onClick={reset}>
                    🔍 Nova busca
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ fontSize:40, marginBottom:12 }}>🔍</div>
                <div style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700, color:"var(--txt)", marginBottom:8 }}>
                  Bateria não encontrada
                </div>
                <div style={{ color:"var(--mut)", fontSize:13, marginBottom:20 }}>
                  Não encontramos uma bateria compatível para esta moto.
                </div>
                <button className="res-cta" onClick={reset}>Tentar novamente</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── RESULT: BATTERY → MOTOS ── */}
      {phase === "result" && result?.type === "battery" && (
        <div style={{ width:"100%", paddingTop:"clamp(32px,5vh,56px)", paddingBottom: 48 }}>
          <div style={{ padding:"0 20px 16px", maxWidth:560, margin:"0 auto", display:"flex", gap:8, alignItems:"center" }}>
            <div style={{ flex:1, background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:10,
                          padding:"9px 14px", fontSize:13, color:"var(--txt)", display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ opacity:.5 }}>🔋</span>
              <span style={{ flex:1, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", fontFamily:"var(--fd)", fontWeight:700 }}>{query}</span>
            </div>
            <button onClick={reset}
              style={{ flexShrink:0, background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:10,
                       color:"var(--mut)", cursor:"pointer", padding:"9px 14px", fontSize:12,
                       fontWeight:700, fontFamily:"var(--fb)", display:"flex", alignItems:"center", gap:5 }}>
              ✕ Limpar
            </button>
          </div>

          <div className="sv-result">
            {result.found ? (
              <>
                {/* Battery card */}
                <div className="res2-card">
                  <div className="res2-blob"/>
                  {result.battery?.image
                    ? <img src={result.battery.image} alt={result.battery.code}
                        style={{ width:90, height:90, objectFit:"contain", position:"relative", zIndex:1, flexShrink:0 }}/>
                    : <div style={{ width:90, height:90, borderRadius:12, background:"var(--s3)", border:"1px solid var(--bd)",
                                    display:"flex", alignItems:"center", justifyContent:"center",
                                    fontSize:30, position:"relative", zIndex:1, flexShrink:0 }}>🔋</div>
                  }
                  <div className="res2-info">
                    <div style={{ fontSize:9, fontWeight:800, letterSpacing:2, textTransform:"uppercase",
                                  color:TYPE_COLORS[result.battery?.type]||"#F5C200", marginBottom:3 }}>
                      {result.battery?.type}
                    </div>
                    <div style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:900, color:"var(--txt)", lineHeight:1 }}>
                      {result.battery?.code}
                    </div>
                    <div className="res2-specs">
                      {[["Ah",result.battery?.ah],["CCA",result.battery?.cca],["V",result.battery?.voltage]]
                        .filter(([,v])=>v)
                        .map(([l,v]) => (
                          <div key={l} className="res2-spec">
                            <div className="res2-spec-val">{v}</div>
                            <div className="res2-spec-lbl">{l}</div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Compatible motos */}
                <div style={{ width:"100%" }}>
                  <div style={{ fontSize:12, color:"var(--mut)", marginBottom:10, textAlign:"center" }}>
                    <span style={{ color:"var(--y)", fontWeight:700 }}>{result.motos.length}</span>
                    {" "}moto{result.motos.length!==1?"s":""} compatível{result.motos.length!==1?"is":""}
                  </div>
                  {(() => {
                    const byBrand = {};
                    result.motos.forEach(m => { byBrand[m.brand]||(byBrand[m.brand]=[]); byBrand[m.brand].push(m); });
                    return Object.keys(byBrand).sort().map(brand => (
                      <div key={brand} style={{ marginBottom:8, background:"var(--s1)", borderRadius:12,
                                                border:"1px solid var(--bd)", overflow:"hidden" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"8px 14px",
                                      background:"rgba(255,255,255,.03)", borderBottom:"1px solid var(--bd)" }}>
                          <BrandLogo brand={brand} size={16}/>
                          <span style={{ fontWeight:700, fontSize:12, color:"var(--y)" }}>{brand}</span>
                          <span style={{ fontSize:10, color:"var(--dim)", marginLeft:"auto" }}>{byBrand[brand].length}</span>
                        </div>
                        {byBrand[brand].map((m,i) => (
                          <div key={i} style={{ display:"flex", justifyContent:"space-between",
                                                padding:"6px 14px 6px 40px",
                                                borderBottom: i<byBrand[brand].length-1 ? "1px solid rgba(255,255,255,.04)" : "none",
                                                fontSize:12, color:"var(--txt)" }}>
                            <span>{m.model}</span>
                            {m.year && <span style={{ color:"var(--mut)", fontSize:11 }}>{m.year}</span>}
                          </div>
                        ))}
                      </div>
                    ));
                  })()}
                </div>
                <button className="res-cta"
                  style={{ background:"rgba(255,255,255,.06)", color:"var(--txt)" }} onClick={reset}>
                  🔍 Nova busca
                </button>
              </>
            ) : (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ fontSize:40, marginBottom:12 }}>🔋</div>
                <div style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:700, color:"var(--txt)", marginBottom:8 }}>
                  Código não encontrado
                </div>
                <div style={{ color:"var(--mut)", fontSize:13, marginBottom:20 }}>
                  Verifique o código e tente novamente.
                </div>
                <button className="res-cta" onClick={reset}>Tentar novamente</button>
              </div>
            )}
          </div>
        </div>
      )}

      {showDealer && <DealerModal dealers={data.dealers} onClose={() => setShowDealer(false)}/>}
    </div>
  );
}


function CatalogView({ data }) {
  const [filter,  setFilter]  = useState("todos");
  const [search,  setSearch]  = useState("");
  const [modal,   setModal]   = useState(null);

  const TYPE_COLORS = { AGM:"#F5C200", GEL:"#4ade80", LITHIUM:"#60a5fa", CHARGER:"#a78bfa" };
  const TYPE_ICONS  = { AGM:"🔋", GEL:"🔋", LITHIUM:"⚡", CHARGER:"🔌" };
  const FILTERS = [
    { key:"todos",   label:"Todos",        icon:"⚡" },
    { key:"AGM",     label:"AGM",          icon:"🔋" },
    { key:"GEL",     label:"GEL",          icon:"🔋" },
    { key:"LITHIUM", label:"Lithium",      icon:"⚡" },
    { key:"CHARGER", label:"Carregadores", icon:"🔌" },
  ];

  const counts = useMemo(() => {
    const c = { todos: data.batteries.length };
    data.batteries.forEach(b => { c[b.type] = (c[b.type] || 0) + 1; });
    return c;
  }, [data.batteries]);

  const filtered = useMemo(() => {
    let list = data.batteries;
    if (filter !== "todos") list = list.filter(b => b.type === filter);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(b => b.code.toLowerCase().includes(q) || b.description?.toLowerCase().includes(q));
    }
    return list.sort((a,b) => a.code.localeCompare(b.code));
  }, [data.batteries, filter, search]);

  useEffect(() => {
    const fn = e => { if (e.key === "Escape") setModal(null); };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, []);

  return (
    <div className="cat-wrap">
      <OrbsBg/>
      <div className="cat-hero">
        <div className="hero-bg"/><div className="hero-grid"/>
        <div className="hero-tag" style={{ marginBottom:12 }}>📦 Linha Completa</div>
        <h1 style={{ fontFamily:"var(--fd)", fontWeight:900, fontSize:"clamp(28px,5vw,56px)", textTransform:"uppercase", lineHeight:.93, letterSpacing:"-.5px", marginBottom:16 }}>
          Catálogo<span style={{ color:"var(--y)", display:"block", marginTop:3 }}>Motobatt</span>
        </h1>
        <div className="cat-filters">
          {FILTERS.map(f => (counts[f.key] > 0 || f.key === "todos") && (
            <button key={f.key} className={`cat-filter-btn${filter === f.key ? " active" : ""}`} onClick={() => setFilter(f.key)}>
              {f.icon} {f.label} <span className="cat-count">({counts[f.key] || 0})</span>
            </button>
          ))}
        </div>
        <div className="cat-search-bar">
          <SearchIcon size={14} style={{ flexShrink:0, opacity:.4, marginRight:6 }}/>
          <input className="cat-search-input" placeholder="Buscar por código ou descrição..." value={search} onChange={e => setSearch(e.target.value)}/>
          {search && <button onClick={() => setSearch("")} style={{ background:"none", border:"none", color:"var(--dim)", cursor:"pointer", fontSize:13 }}>✕</button>}
        </div>
      </div>

      <div className="cat-grid">
        {filtered.length === 0 && (
          <div className="cat-empty" style={{ gridColumn:"1/-1" }}>
            <div style={{ fontSize:40, marginBottom:12, opacity:.3 }}>📦</div>
            <div style={{ fontSize:15, fontWeight:700, marginBottom:6 }}>Nenhum produto encontrado</div>
          </div>
        )}
        {filtered.map((b, i) => {
          const color = TYPE_COLORS[b.type] || "#F5C200";
          const isBat = b.type === "AGM" || b.type === "GEL" || b.type === "LITHIUM";
          return (
            <div key={b.id} className="cat-card" onClick={() => setModal(b)} style={{ animationDelay:`${Math.min(i,20)*.04}s`, cursor:"pointer" }}>
              <div style={{ alignSelf:"flex-start", padding:"3px 10px", borderRadius:20, background:`${color}22`, border:`1px solid ${color}44`, fontSize:9, fontWeight:800, letterSpacing:1.5, textTransform:"uppercase", color, marginBottom:4 }}>{b.type}</div>
              <div style={{ width:90, height:90, display:"flex", alignItems:"center", justifyContent:"center" }}>
                {b.image
                  ? <img src={b.image} alt={b.code} style={{ width:90, height:90, objectFit:"contain", filter:"drop-shadow(0 4px 12px rgba(245,194,0,.25))" }}/>
                  : <div style={{ width:80, height:80, borderRadius:12, background:"var(--s2)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, color:"var(--dim)" }}>{TYPE_ICONS[b.type] || "📦"}</div>
                }
              </div>
              <div className="cat-card-code">{b.code}</div>
              {isBat && (b.ah > 0 || b.cca > 0) && (
                <div className="cat-card-specs">
                  {b.ah  > 0 && <span className="cat-spec-pill">{b.ah} Ah</span>}
                  {b.cca > 0 && <span className="cat-spec-pill">{b.cca} CCA</span>}
                  {b.type && <span className="cat-spec-pill">{b.type}</span>}
                </div>
              )}
              <div className="cat-card-desc">{b.description?.replace(/BATERIA MOTOBATT /i,"").replace(/MOTOBATT /i,"").trim()}</div>
              <div style={{ fontSize:9, color:"var(--dim)", letterSpacing:1, marginTop:"auto", paddingTop:6, textTransform:"uppercase", opacity:.6 }}>Ver ficha técnica →</div>
            </div>
          );
        })}
      </div>

      {modal && (
        <div className="cat-modal-bg" onClick={() => setModal(null)}>
          <div className="cat-modal" onClick={e => e.stopPropagation()}>
            <div className="cat-modal-hdr">
              <div style={{ display:"flex", alignItems:"center", gap:14, flex:1, minWidth:0 }}>
                {modal.image
                  ? <img src={modal.image} alt={modal.code} style={{ width:80, height:80, objectFit:"contain", filter:"drop-shadow(0 4px 16px rgba(245,194,0,.4))", flexShrink:0, borderRadius:10, background:"var(--s3)", padding:6 }}/>
                  : <div style={{ width:80, height:80, borderRadius:10, background:"var(--s3)", border:"1px solid var(--bd)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>🔋</div>
                }
                <div style={{ minWidth:0 }}>
                  <div style={{ fontSize:10, fontWeight:800, letterSpacing:2, textTransform:"uppercase", color:(TYPE_COLORS[modal.type]||"#F5C200"), marginBottom:3 }}>{modal.type}</div>
                  <div style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:900, color:(TYPE_COLORS[modal.type]||"#F5C200"), letterSpacing:1, lineHeight:1 }}>{modal.code}</div>
                  <div style={{ fontSize:11, color:"var(--dim)", marginTop:4, lineHeight:1.4 }}>{modal.description?.replace(/BATERIA MOTOBATT /i,"").replace(/MOTOBATT /i,"").trim()}</div>
                </div>
              </div>
              <button className="cat-modal-close" onClick={() => setModal(null)}>✕</button>
            </div>
            <div className="cat-modal-body">
              {/* ── Specs table ── */}
              {(modal.ah > 0 || modal.voltage > 0) && (
                <div className="cat-modal-section">
                  <div className="cat-modal-section-title">⚡ Especificações Técnicas</div>
                  <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                    <tbody>
                      {[
                        ["Voltagem",              modal.voltage > 0 ? `${modal.voltage}V` : null],
                        ["CCA",                   modal.cca    > 0 ? `${modal.cca}`       : null],
                        ["Capacidade",            modal.ah     > 0 ? `${modal.ah} Ah`     : null],
                        ["Peso",                  modal.weight || null],
                        ["Comp x Larg x Alt",     modal.dims   || null],
                        ["Distribuição Terminais", modal.terminals > 0 ? String(modal.terminals) : null],
                        ["Espaçador",             modal.spacer && modal.spacer !== "NA" ? modal.spacer : null],
                        ["Substitui",             modal.replaces || null],
                      ].filter(([,v]) => v).map(([lbl, val], i) => (
                        <tr key={lbl} style={{ borderBottom:"1px solid var(--bd)", background: i%2===0 ? "rgba(255,255,255,.02)" : "transparent" }}>
                          <td style={{ padding:"7px 12px", color:"var(--mut)", fontWeight:600, fontSize:12, whiteSpace:"nowrap", width:"42%", verticalAlign:"top" }}>{lbl}</td>
                          <td style={{ padding:"7px 12px", color:"var(--txt)", fontSize:12, lineHeight:1.5 }}>{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* ── Compatible motos ── */}
              {(() => {
                const motos = data.compatibility.filter(c => c.batteryId === modal.id);
                if (!motos.length) return null;
                const byBrand = {};
                motos.forEach(m => { byBrand[m.brand] || (byBrand[m.brand] = []); byBrand[m.brand].push(m); });
                const brands = Object.keys(byBrand).sort();
                return (
                  <div className="cat-modal-section">
                    <div className="cat-modal-section-title">🏍 Compatibilidades ({motos.length} motos)</div>
                    <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
                      {brands.map(brand => (
                        <div key={brand}>
                          <div style={{ display:"flex", alignItems:"center", gap:8, padding:"6px 12px", background:"rgba(245,194,0,.06)", borderBottom:"1px solid var(--bd)" }}>
                            <BrandLogo brand={brand} size={20}/>
                            <span style={{ fontFamily:"var(--fb)", fontWeight:700, fontSize:12, color:"var(--y)", letterSpacing:.5 }}>{brand}</span>
                            <span style={{ fontSize:10, color:"var(--dim)", marginLeft:"auto" }}>{byBrand[brand].length} modelo(s)</span>
                          </div>
                          {byBrand[brand].map((m, i) => (
                            <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"5px 12px 5px 44px", borderBottom:"1px solid rgba(255,255,255,.04)", fontSize:12, color:"var(--txt)" }}>
                              <span>{m.model}</span>
                              {m.year && <span style={{ color:"var(--mut)", fontSize:11, flexShrink:0, marginLeft:8 }}>{m.year}</span>}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── COMPARE VIEW ───────────────────────────────────────────────────── */
function CompareView({ data }) {
  const [codeA, setCodeA] = useState("");
  const [codeB, setCodeB] = useState("");

  const batteries = useMemo(() => data.batteries.slice().sort((a,b) => a.code.localeCompare(b.code)), [data.batteries]);
  const batA = batteries.find(b => b.code === codeA) || null;
  const batB = batteries.find(b => b.code === codeB) || null;
  const countA = useMemo(() => batA ? data.compatibility.filter(c => c.batteryId === batA.id).length : 0, [batA, data.compatibility]);
  const countB = useMemo(() => batB ? data.compatibility.filter(c => c.batteryId === batB.id).length : 0, [batB, data.compatibility]);

  function Panel({ code, other, count, onChange, label }) {
    const bat = code ? batteries.find(b => b.code === code) : null;
    return (
      <div className={`cmp-panel${bat ? " filled" : ""}`}>
        <div className="cmp-panel-lbl">⚡ {label}</div>
        <select className="cmp-select" value={code} onChange={e => onChange(e.target.value)}>
          <option value="">Escolher bateria...</option>
          {batteries.map(b => <option key={b.id} value={b.code} disabled={b.code === other}>{b.code} — {b.ah}Ah · {b.type}</option>)}
        </select>
        {bat ? (
          <>
            <div className="cmp-panel-code">{bat.code}<button className="cmp-clear" onClick={() => onChange("")}>✕</button></div>
            <div className="cmp-panel-img">
              {bat.image
                ? <img src={bat.image} style={{ width:90, height:90, objectFit:"contain", filter:"drop-shadow(0 4px 16px rgba(245,194,0,.35))" }} alt={bat.code}/>
                : <div style={{ width:80, height:80, borderRadius:12, background:"var(--s3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:900, color:"var(--dim)", fontFamily:"var(--fd)" }}>MB</div>
              }
            </div>
            <div className="cmp-panel-specs">
              {[["Capacidade", bat.ah,      "Ah",    other ? (code === codeA ? batA?.ah > batB?.ah : batB?.ah > batA?.ah) : false],
                ["CCA",        bat.cca,     "A",     other ? (code === codeA ? batA?.cca > batB?.cca : batB?.cca > batA?.cca) : false],
                ["Voltagem",   bat.voltage, "V",     false],
                ["Cobertura",  count,       "motos", other ? (code === codeA ? countA > countB : countB > countA) : false],
              ].map(([lbl, val, unit, better]) => (
                <div key={lbl} className="cmp-panel-spec">
                  <span className="cmp-panel-spec-lbl">{lbl}</span>
                  <span className={`cmp-panel-spec-val${better ? " better" : ""}`}>{val}<em> {unit}</em></span>
                </div>
              ))}
            </div>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}>
              <TypeBadge type={bat.type}/>
            </div>
          </>
        ) : (
          <div style={{ textAlign:"center", padding:"24px 0", color:"var(--dim)", fontSize:12 }}>
            <div style={{ fontSize:28, marginBottom:8, opacity:.3 }}>🔋</div>Escolha uma bateria acima
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="cmp-wrap">
      <OrbsBg/>
      <div className="cmp-hero">
        <div className="hero-bg"/><div className="hero-grid"/>
        <div className="hero-tag" style={{ marginBottom:12 }}>⚡ Comparador</div>
        <h1 style={{ fontFamily:"var(--fd)", fontWeight:900, fontSize:"clamp(26px,5vw,52px)", textTransform:"uppercase", lineHeight:.93, marginBottom:20 }}>
          Compare<span style={{ color:"var(--y)", display:"block", marginTop:3 }}>baterias</span>
        </h1>
        <div className="cmp-layout">
          <Panel code={codeA} other={codeB} count={countA} onChange={setCodeA} label="Bateria A"/>
          <div className="cmp-vs-col">VS</div>
          <Panel code={codeB} other={codeA} count={countB} onChange={setCodeB} label="Bateria B"/>
        </div>
        {(!batA || !batB) && (
          <div style={{ fontSize:12, color:"var(--dim)", textAlign:"center", marginTop:-8 }}>
            {!batA && !batB ? "Selecione duas baterias para comparar" : "Selecione a segunda bateria"}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── LOGIN VIEW ─────────────────────────────────────────────────────── */
function LoginView({ onSuccess }) {
  const [user,  setUser]  = useState("");
  const [pass,  setPass]  = useState("");
  const [error, setError] = useState("");

  function login() {
    const auth = getAuth();
    if (user === auth.user && pass === auth.pass) { onSuccess(); }
    else { setError("Usuário ou senha incorretos."); setTimeout(() => setError(""), 3000); }
  }

  return (
    <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 20px" }}>
      <div style={{ background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:16, padding:"40px 36px", width:"100%", maxWidth:380, boxShadow:"0 8px 40px rgba(0,0,0,.4)" }}>
        <div style={{ textAlign:"center", marginBottom:28 }}>
          <div style={{ fontSize:32, marginBottom:8 }}>🔐</div>
          <div style={{ fontFamily:"var(--fb)", fontSize:18, fontWeight:700, color:"var(--y)", letterSpacing:1 }}>ACESSO ADMIN</div>
          <div style={{ fontSize:12, color:"var(--mut)", marginTop:4 }}>Área restrita — Motobatt</div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {[["Usuário","text",user,setUser,"admin"],["Senha","password",pass,setPass,"••••••••"]].map(([lbl,type,val,set,ph]) => (
            <div key={lbl}>
              <label style={{ display:"block", fontSize:11, color:"var(--mut)", fontFamily:"var(--fb)", fontWeight:700, letterSpacing:1, marginBottom:5, textTransform:"uppercase" }}>{lbl}</label>
              <input className="fi" type={type} value={val} onChange={e => set(e.target.value)} onKeyDown={e => e.key === "Enter" && login()} placeholder={ph} style={{ width:"100%", boxSizing:"border-box" }}/>
            </div>
          ))}
          {error && <div style={{ color:"#ff4d4d", fontSize:12, textAlign:"center", padding:"6px 12px", background:"rgba(255,77,77,.1)", borderRadius:6 }}>{error}</div>}
          <button onClick={login} style={{ marginTop:6, padding:12, borderRadius:10, border:"none", cursor:"pointer", background:"var(--y)", color:"#000", fontFamily:"var(--fb)", fontSize:13, fontWeight:800, letterSpacing:1, textTransform:"uppercase" }}>Entrar</button>
        </div>
      </div>
    </div>
  );
}

/* ─── ADMIN — COMPAT TAB ─────────────────────────────────────────────── */
function CompatAdmin({ data, updateData, showToast }) {
  const [form, setForm] = useState({ brand:"", model:"", year:"", batteryId:"" });
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const fileRef = useRef(null);

  const list = useMemo(() => {
    if (!search.trim()) return data.compatibility;
    const q = search.trim().toLowerCase();
    return data.compatibility.filter(c => c.brand.toLowerCase().includes(q) || c.model.toLowerCase().includes(q));
  }, [data.compatibility, search]);

  function save() {
    if (!form.brand || !form.model || !form.year || !form.batteryId) { showToast("Preencha todos os campos","err"); return; }
    if (editing) {
      updateData({ ...data, compatibility: data.compatibility.map(c => c.id === editing ? { ...form, id:editing } : c) });
      showToast("✅ Atualizado!");
    } else {
      const id = `c_${Date.now()}`;
      updateData({ ...data, compatibility: [...data.compatibility, { ...form, id }] });
      showToast("✅ Adicionado!");
    }
    setForm({ brand:"", model:"", year:"", batteryId:"" }); setEditing(null);
  }

  function del(id) { updateData({ ...data, compatibility: data.compatibility.filter(c => c.id !== id) }); }
  function edit(c)  { setForm({ brand:c.brand, model:c.model, year:c.year, batteryId:c.batteryId }); setEditing(c.id); }

  // Converte array de arrays (linhas/colunas) em registros de compatibilidade
  function rowsToCompat(rows) {
    if (rows.length < 2) return [];
    const batMap = {};
    data.batteries.forEach(b => { batMap[b.code.toUpperCase()] = b.id; });

    const headers = rows[0].map(h => String(h || "").toLowerCase().replace(/[^a-záéíóúãõâêîôûç_\s]/g,"").trim());
    const col = key => headers.findIndex(h => key.some(k => h.includes(k)));
    const colBrand = col(["marca","brand"]);
    const colModel = col(["modelo","model"]);
    const colYear  = col(["ano","year"]);
    const colBat   = col(["bateria","battery","codigo","code","cod"]);

    const result = [];
    for (let i = 1; i < rows.length; i++) {
      const r = rows[i];
      const brand = String(r[colBrand] || "").toUpperCase().trim();
      const model = String(r[colModel] || "").toUpperCase().trim();
      const year  = String(r[colYear]  || "").replace(/[^\d]/g,"").substring(0,4);
      const raw   = String(r[colBat]   || "").toUpperCase().trim();
      const batteryId = batMap[raw] || raw;
      if (!brand || !model || !year) continue;
      result.push({ id:`ci${i}_${Date.now()}`, brand, model, year, batteryId });
    }
    return result;
  }

  function importFile(e) {
    const file = e.target.files[0]; if (!file) return;
    const isXLSX = /\.(xlsx|xls|ods)$/i.test(file.name);

    if (isXLSX) {
      // ── XLSX via SheetJS ──────────────────────────────────────
      const script = document.getElementById("sheetjs-cdn");
      const doRead = () => {
        const reader = new FileReader();
        reader.onload = ev => {
          try {
            const XLSX = window.XLSX;
            const wb   = XLSX.read(new Uint8Array(ev.target.result), { type:"array" });
            const ws   = wb.Sheets[wb.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(ws, { header:1, defval:"" });
            const newCompat = rowsToCompat(rows);
            if (!newCompat.length) { showToast("Nenhum dado reconhecido no XLSX","err"); return; }
            updateData({ ...data, compatibility:[...data.compatibility, ...newCompat] });
            showToast(`✅ ${newCompat.length} registros importados do XLSX!`);
          } catch(ex) { showToast("Erro XLSX: " + ex.message,"err"); }
        };
        reader.readAsArrayBuffer(file);
      };
      if (window.XLSX) { doRead(); }
      else if (!script) {
        showToast("⏳ Carregando SheetJS...","ok");
        const s = document.createElement("script");
        s.id  = "sheetjs-cdn";
        s.src = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
        s.onload  = doRead;
        s.onerror = () => showToast("Erro ao carregar SheetJS","err");
        document.head.appendChild(s);
      } else {
        script.onload = doRead; // já está carregando
      }
    } else {
      // ── CSV / TXT ─────────────────────────────────────────────
      const reader = new FileReader();
      reader.onload = ev => {
        try {
          const lines = ev.target.result.split("\n").map(l => l.trim()).filter(Boolean);
          if (lines.length < 2) { showToast("CSV vazio","err"); return; }
          const sep  = lines[0].includes(";") ? ";" : lines[0].includes("\t") ? "\t" : ",";
          const rows = lines.map(l => l.split(sep).map(c => c.replace(/^"|"$/g,"").trim()));
          const newCompat = rowsToCompat(rows);
          if (!newCompat.length) { showToast("Nenhum dado reconhecido no CSV","err"); return; }
          updateData({ ...data, compatibility:[...data.compatibility, ...newCompat] });
          showToast(`✅ ${newCompat.length} registros importados do CSV!`);
        } catch(ex) { showToast("Erro CSV: " + ex.message,"err"); }
      };
      reader.readAsText(file, "UTF-8");
    }
    e.target.value = "";
  }

  return (
    <div style={{ padding:20 }}>
      {/* Add/Edit form */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 100px 1fr auto auto", gap:8, marginBottom:16, alignItems:"end" }}>
        {[["Marca",     "brand",     form.brand,    v => setForm(f=>({...f,brand:v.toUpperCase()}))],
          ["Modelo",    "model",     form.model,    v => setForm(f=>({...f,model:v.toUpperCase()}))],
          ["Ano",       "year",      form.year,     v => setForm(f=>({...f,year:v}))],
        ].map(([lbl,key,val,set]) => (
          <div key={key}>
            <label style={{ display:"block", fontSize:11, color:"var(--mut)", marginBottom:4, textTransform:"uppercase", letterSpacing:1 }}>{lbl}</label>
            <input className="fi" value={val} onChange={e => set(e.target.value)} style={{ width:"100%", boxSizing:"border-box" }}/>
          </div>
        ))}
        <div>
          <label style={{ display:"block", fontSize:11, color:"var(--mut)", marginBottom:4, textTransform:"uppercase", letterSpacing:1 }}>Bateria</label>
          <select className="fsel" style={{ width:"100%" }} value={form.batteryId} onChange={e => setForm(f=>({...f,batteryId:e.target.value}))}>
            <option value="">Selecione...</option>
            {data.batteries.map(b => <option key={b.id} value={b.id}>{b.code}</option>)}
          </select>
        </div>
        <div style={{ paddingTop:20 }}>
          <button onClick={save} style={{ padding:"9px 16px", borderRadius:8, border:"none", cursor:"pointer", background:"var(--y)", color:"#000", fontFamily:"var(--fb)", fontWeight:700, fontSize:12, whiteSpace:"nowrap" }}>
            {editing ? "Salvar" : "+ Add"}
          </button>
        </div>
        {editing && (
          <div style={{ paddingTop:20 }}>
            <button onClick={() => { setForm({brand:"",model:"",year:"",batteryId:""}); setEditing(null); }} style={{ padding:"9px 14px", borderRadius:8, border:"1px solid var(--bd)", background:"transparent", color:"var(--mut)", cursor:"pointer", fontFamily:"var(--fb)", fontSize:12 }}>✕</button>
          </div>
        )}
      </div>

      {/* CSV import */}
      <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:16 }}>
        <input className="fi" placeholder="Buscar marca ou modelo..." value={search} onChange={e => setSearch(e.target.value)} style={{ flex:1 }}/>
        <button onClick={() => fileRef.current?.click()} style={{ padding:"8px 14px", borderRadius:8, border:"1px solid #60a5fa", background:"transparent", color:"#60a5fa", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>⬆ CSV / XLSX</button>
        <input ref={fileRef} type="file" accept=".csv,.txt,.xlsx,.xls,.ods" style={{ display:"none" }} onChange={importFile}/>
        <span style={{ fontSize:12, color:"var(--dim)" }}>{data.compatibility.length} registros</span>
      </div>

      {/* Table */}
      <div style={{ overflowX:"auto" }}>
        <table className="tbl">
          <thead><tr><th>Marca</th><th>Modelo</th><th>Ano</th><th>Bateria</th><th style={{ width:70 }}></th></tr></thead>
          <tbody>
            {list.length === 0
              ? <tr className="empty"><td colSpan={5}>Nenhum registro</td></tr>
              : list.slice(0, 200).map(c => {
                  const bat = data.batteries.find(b => b.id === c.batteryId);
                  return (
                    <tr key={c.id}>
                      <td style={{ fontWeight:600, color:"var(--y)", fontSize:13 }}>{c.brand}</td>
                      <td>{c.model}</td>
                      <td>{c.year}</td>
                      <td><span className="bdg bdy">{bat?.code || c.batteryId}</span></td>
                      <td>
                        <div style={{ display:"flex", gap:4 }}>
                          <button className="editbtn" onClick={() => edit(c)}>✏</button>
                          <button className="delbtn"  onClick={() => del(c.id)}><TrashIcon size={13}/></button>
                        </div>
                      </td>
                    </tr>
                  );
                })
            }
          </tbody>
        </table>
        {list.length > 200 && <div style={{ textAlign:"center", padding:12, fontSize:12, color:"var(--mut)" }}>Mostrando 200 de {list.length}. Use a busca para filtrar.</div>}
      </div>
    </div>
  );
}

/* ─── ADMIN — BATTERIES TAB ──────────────────────────────────────────── */
function BatteriesAdmin({ data, updateData, showToast }) {
  const empty = { code:"", voltage:"12", ah:"", cca:"", type:"AGM", description:"", image:"", category:"bateria" };
  const [form,    setForm]    = useState(empty);
  const [editing, setEditing] = useState(null);
  const [uploading, setUploading] = useState(false);
  const fileImgRef = useRef(null);

  function save() {
    if (!form.code) { showToast("Código obrigatório","err"); return; }
    const bat = { ...form, voltage:+form.voltage||12, ah:+form.ah||0, cca:+form.cca||0 };
    if (editing) {
      updateData({ ...data, batteries: data.batteries.map(b => b.id === editing ? { ...bat, id:editing } : b) });
      showToast("✅ Atualizado!");
    } else {
      const id = `b_${Date.now()}`;
      updateData({ ...data, batteries: [...data.batteries, { ...bat, id }] });
      showToast("✅ Adicionado!");
    }
    setForm(empty); setEditing(null);
  }

  function del(id) { updateData({ ...data, batteries: data.batteries.filter(b => b.id !== id) }); }
  function edit(b) { setForm({ code:b.code, voltage:String(b.voltage), ah:String(b.ah), cca:String(b.cca), type:b.type, description:b.description||"", image:b.image||"", category:b.category||"bateria" }); setEditing(b.id); }

  async function uploadImg(e) {
    const file = e.target.files[0]; if (!file) return;
    setUploading(true);
    try {
      const url = await uploadImage(file);
      setForm(f => ({ ...f, image:url }));
      showToast("✅ Imagem enviada!");
    } catch(ex) { showToast("Erro upload: " + ex.message,"err"); }
    finally { setUploading(false); e.target.value=""; }
  }

  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"grid", gridTemplateColumns:"130px 70px 70px 70px 100px 1fr", gap:8, marginBottom:8 }}>
        {[["Código","code",form.code],["Voltagem","voltage",form.voltage],["Ah","ah",form.ah],["CCA","cca",form.cca]].map(([lbl,key,val])=>(
          <div key={key}>
            <label style={{ display:"block", fontSize:11, color:"var(--mut)", marginBottom:4, textTransform:"uppercase", letterSpacing:1 }}>{lbl}</label>
            <input className="fi" value={val} onChange={e => setForm(f=>({...f,[key]:key==="code"?e.target.value.toUpperCase():e.target.value}))} style={{ width:"100%", boxSizing:"border-box" }}/>
          </div>
        ))}
        <div>
          <label style={{ display:"block", fontSize:11, color:"var(--mut)", marginBottom:4, textTransform:"uppercase", letterSpacing:1 }}>Tipo</label>
          <select className="fsel" style={{ width:"100%" }} value={form.type} onChange={e => setForm(f=>({...f,type:e.target.value}))}>
            {["AGM","GEL","LITHIUM","CHARGER"].map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label style={{ display:"block", fontSize:11, color:"var(--mut)", marginBottom:4, textTransform:"uppercase", letterSpacing:1 }}>Descrição</label>
          <input className="fi" value={form.description} onChange={e => setForm(f=>({...f,description:e.target.value}))} style={{ width:"100%", boxSizing:"border-box" }}/>
        </div>
      </div>
      <div style={{ display:"flex", gap:8, marginBottom:16, alignItems:"center" }}>
        <input className="fi" placeholder="URL da imagem" value={form.image} onChange={e => setForm(f=>({...f,image:e.target.value}))} style={{ flex:1 }}/>
        <label style={{ display:"inline-flex", alignItems:"center", gap:6, padding:"8px 14px", borderRadius:8, cursor:"pointer", background:"var(--s3)", border:"1px solid var(--bd)", color:"var(--txt)", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>
          {uploading ? "⏳ Enviando..." : "📁 Upload"}
          <input type="file" accept="image/*" style={{ display:"none" }} onChange={uploadImg} disabled={uploading}/>
        </label>
        <button onClick={save} style={{ padding:"9px 18px", borderRadius:8, border:"none", cursor:"pointer", background:"var(--y)", color:"#000", fontFamily:"var(--fb)", fontWeight:700, fontSize:12, whiteSpace:"nowrap" }}>
          {editing ? "Salvar" : "+ Add"}
        </button>
        {editing && <button onClick={() => { setForm(empty); setEditing(null); }} style={{ padding:"9px 12px", borderRadius:8, border:"1px solid var(--bd)", background:"transparent", color:"var(--mut)", cursor:"pointer" }}>✕</button>}
      </div>

      <div style={{ overflowX:"auto" }}>
        <table className="tbl">
          <thead><tr><th>Código</th><th>Tipo</th><th>Ah</th><th>CCA</th><th>V</th><th>Descrição</th><th style={{ width:70 }}></th></tr></thead>
          <tbody>
            {data.batteries.length === 0
              ? <tr className="empty"><td colSpan={7}>Nenhuma bateria</td></tr>
              : data.batteries.map(b => (
                <tr key={b.id}>
                  <td style={{ fontWeight:700, color:"var(--y)", fontFamily:"var(--fd)", fontSize:13 }}>{b.code}</td>
                  <td><span className="bdg bdy" style={{ fontSize:10 }}>{b.type}</span></td>
                  <td>{b.ah}</td><td>{b.cca}</td><td>{b.voltage}</td>
                  <td style={{ fontSize:11, color:"var(--mut)", maxWidth:200, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{b.description}</td>
                  <td><div style={{ display:"flex", gap:4 }}>
                    <button className="editbtn" onClick={() => edit(b)}>✏</button>
                    <button className="delbtn"  onClick={() => del(b.id)}><TrashIcon size={13}/></button>
                  </div></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── ADMIN — DEALERS TAB ────────────────────────────────────────────── */
function DealersAdmin({ data, updateData, showToast }) {
  const fileRef = useRef(null);

  function rowsToDealers(rows) {
    if (rows.length < 2) return [];
    const headers = rows[0].map(h => String(h || "").toLowerCase().replace(/"/g,"").trim());
    const get = (cols, ...keys) => { for (const k of keys) { const idx = headers.indexOf(k); if (idx >= 0 && cols[idx] != null) return String(cols[idx]).replace(/"/g,"").trim(); } return ""; };
    return rows.slice(1).map((cols, i) => ({
      id:       `d_${i}_${Date.now()}`,
      nome:      get(cols,"nome","nome_revenda","revenda","name"),
      rua:       get(cols,"rua","endereco","address","logradouro"),
      numero:    get(cols,"numero","number","num"),
      bairro:    get(cols,"bairro","district","neighborhood"),
      cidade:    get(cols,"cidade","city"),
      uf:        get(cols,"uf","estado","state").toUpperCase().substring(0,2),
      cep:       get(cols,"cep","zip"),
      telefone:  get(cols,"telefone","fone","phone","tel"),
    })).filter(d => d.nome || d.cidade);
  }

  function importFile(e) {
    const file = e.target.files[0]; if (!file) return;
    const isXLSX = /\.(xlsx|xls|ods)$/i.test(file.name);

    if (isXLSX) {
      const doRead = () => {
        const reader = new FileReader();
        reader.onload = async ev => {
          try {
            const wb  = window.XLSX.read(new Uint8Array(ev.target.result), { type:"array" });
            const ws  = wb.Sheets[wb.SheetNames[0]];
            const rows = window.XLSX.utils.sheet_to_json(ws, { header:1, defval:"" });
            const dealers = rowsToDealers(rows);
            if (!dealers.length) { showToast("Nenhuma revenda reconhecida","err"); return; }
            await updateData({ ...data, dealers }, `✅ ${dealers.length} revendas salvas na nuvem!`);
          } catch(ex) { showToast("Erro XLSX: " + ex.message,"err"); }
        };
        reader.readAsArrayBuffer(file);
      };
      if (window.XLSX) { doRead(); }
      else {
        showToast("⏳ Carregando SheetJS...","ok");
        const s = document.createElement("script");
        s.src = "https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js";
        s.onload  = doRead;
        s.onerror = () => showToast("Erro ao carregar SheetJS","err");
        document.head.appendChild(s);
      }
    } else {
      const reader = new FileReader();
      reader.onload = async ev => {
        try {
          const lines = ev.target.result.split("\n").map(l => l.trim()).filter(Boolean);
          if (lines.length < 2) { showToast("CSV vazio","err"); return; }
          const sep  = lines[0].includes(";") ? ";" : ",";
          const rows = lines.map(l => l.split(sep));
          const dealers = rowsToDealers(rows);
          if (!dealers.length) { showToast("Nenhuma revenda reconhecida","err"); return; }
          await updateData({ ...data, dealers }, `✅ ${dealers.length} revendas salvas na nuvem!`);
        } catch(ex) { showToast("Erro CSV: " + ex.message,"err"); }
      };
      reader.readAsText(file, "UTF-8");
    }
    e.target.value = "";
  }

  return (
    <div style={{ padding:20 }}>
      <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:16 }}>
        <button onClick={() => fileRef.current?.click()} style={{ padding:"9px 16px", borderRadius:8, border:"1px solid #60a5fa", background:"transparent", color:"#60a5fa", cursor:"pointer", fontFamily:"var(--fb)", fontSize:12, fontWeight:700 }}>⬆ Importar CSV / XLSX</button>
        <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls,.ods" style={{ display:"none" }} onChange={importFile}/>
        <span style={{ fontSize:12, color:"var(--dim)" }}>{data.dealers.length} revendas</span>
      </div>
      <div style={{ overflowX:"auto" }}>
        <table className="tbl">
          <thead><tr><th>Nome</th><th>Cidade</th><th>UF</th><th>Bairro</th><th>Endereço</th><th>CEP</th><th>Telefone</th><th style={{ width:50 }}></th></tr></thead>
          <tbody>
            {data.dealers.length === 0
              ? <tr className="empty"><td colSpan={8}>Nenhuma revenda. Importe um CSV.</td></tr>
              : data.dealers.map(d => (
                <tr key={d.id}>
                  <td style={{ fontWeight:600, color:"var(--y)", fontSize:13 }}>{d.nome||"—"}</td>
                  <td>{d.cidade||"—"}</td>
                  <td><span className="bdg bdy" style={{ fontSize:11 }}>{d.uf||"—"}</span></td>
                  <td style={{ color:"var(--mut)", fontSize:12 }}>{d.bairro||"—"}</td>
                  <td style={{ color:"var(--mut)", fontSize:12 }}>{[d.rua,d.numero].filter(Boolean).join(", ")||"—"}</td>
                  <td style={{ color:"var(--mut)", fontSize:12 }}>{d.cep||"—"}</td>
                  <td style={{ fontSize:12 }}>{d.telefone||"—"}</td>
                  <td><button className="delbtn" onClick={() => updateData({...data,dealers:data.dealers.filter(x=>x.id!==d.id)})}><TrashIcon size={13}/></button></td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ─── ADMIN — SECURITY TAB ───────────────────────────────────────────── */
function SecurityAdmin({ showToast }) {
  const [cur,  setCur]  = useState("");
  const [next, setNext] = useState("");
  const [conf, setConf] = useState("");
  const [curU, setCurU] = useState("");
  const [nextU,setNextU]= useState("");
  const [saving, setSaving] = useState(false);

  function savePass() {
    setSaving(false);
    const auth = getAuth();
    if (cur !== auth.pass) { showToast("Senha atual incorreta","err"); return; }
    if (!next || next !== conf) { showToast("Nova senha não confere","err"); return; }
    saveAuth({ ...auth, pass: next });
    showToast("✅ Senha alterada!"); setCur(""); setNext(""); setConf("");
  }

  function saveUser() {
    const auth = getAuth();
    if (!nextU) { showToast("Usuário não pode ser vazio","err"); return; }
    saveAuth({ ...auth, user: nextU });
    showToast("✅ Usuário alterado!"); setCurU(""); setNextU("");
  }

  const inp = (lbl,type,val,set) => (
    <div key={lbl}>
      <label style={{ display:"block", fontSize:11, color:"var(--mut)", fontFamily:"var(--fb)", fontWeight:700, letterSpacing:1, marginBottom:5, textTransform:"uppercase" }}>{lbl}</label>
      <input className="fi" type={type} value={val} onChange={e=>set(e.target.value)} style={{ width:"100%", boxSizing:"border-box" }}/>
    </div>
  );

  return (
    <div style={{ padding:24, maxWidth:460, display:"flex", flexDirection:"column", gap:24 }}>
      <div style={{ background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:12, padding:20 }}>
        <div style={{ fontFamily:"var(--fd)", fontSize:16, fontWeight:800, textTransform:"uppercase", letterSpacing:1, marginBottom:16 }}>🔑 Alterar Senha</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {inp("Senha Atual","password",cur,setCur)}
          {inp("Nova Senha","password",next,setNext)}
          {inp("Confirmar Nova Senha","password",conf,setConf)}
          <button onClick={savePass} style={{ marginTop:6, padding:"10px", borderRadius:8, border:"none", cursor:"pointer", background:"var(--y)", color:"#000", fontFamily:"var(--fb)", fontSize:12, fontWeight:800, textTransform:"uppercase", letterSpacing:1 }}>Salvar Senha</button>
        </div>
      </div>
      <div style={{ background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:12, padding:20 }}>
        <div style={{ fontFamily:"var(--fd)", fontSize:16, fontWeight:800, textTransform:"uppercase", letterSpacing:1, marginBottom:16 }}>👤 Alterar Usuário</div>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {inp("Usuário Atual","text",curU,setCurU)}
          {inp("Novo Usuário","text",nextU,setNextU)}
          <button onClick={saveUser} style={{ marginTop:6, padding:"10px", borderRadius:8, border:"none", cursor:"pointer", background:"var(--y)", color:"#000", fontFamily:"var(--fb)", fontSize:12, fontWeight:800, textTransform:"uppercase", letterSpacing:1 }}>Salvar Usuário</button>
        </div>
      </div>
    </div>
  );
}

/* ─── ADMIN VIEW ─────────────────────────────────────────────────────── */

/* ─── CLOUD ADMIN ──────────────────────────────────────────────────────── */
const CLOUD_SPECS = {"MB10U":{"voltage":12,"ah":14.5,"cca":175,"weight":"4,3 kg","dims":"135 x 90 x 146 mm","spacer":"Fundo 1 = 9 mm","terminals":4,"replaces":"12N103A; 12N103A1; 12N103A2; 12N103B; YB10AA2; YB10LA2; YB10LB; YB10LB2; 12N113A; 12N113A1; 12N113B"},"MB12U":{"voltage":12,"ah":14,"cca":170,"weight":"4,4 kg","dims":"134 x 80 x 161 mm","spacer":"Fundo 1 = 14 mm","terminals":4,"replaces":"YB12AA; YB12AAS; YB12AAWS; YB12ALA; YB12ALA2; YB12AB; YB12CA; 12N124A; 12N12A4A1"},"MB51814":{"voltage":12,"ah":20,"cca":220,"weight":"6,75 kg","dims":"186 x 82 x 171 mm","spacer":"NA","terminals":4,"replaces":"51814; 51913; YT19BL-BS"},"MB7BB":{"voltage":12,"ah":9,"cca":140,"weight":"3,0 kg","dims":"150 x 60 x 130 mm","spacer":"NA","terminals":4,"replaces":"YB7B-B"},"MB7U":{"voltage":12,"ah":7,"cca":100,"weight":"2,4 kg","dims":"151 x 64 x 94 mm","spacer":"NA","terminals":2,"replaces":"YT7BBS; YT7B4"},"MBT12B4":{"voltage":12,"ah":11,"cca":165,"weight":"3,52 kg","dims":"150 x 70 x 130 mm","spacer":"NA","terminals":2,"replaces":"YT12BBS; YT12B4"},"MBTZ14S":{"voltage":12,"ah":11.5,"cca":190,"weight":"3,5 kg","dims":"151 x 87 x 110 mm","spacer":"NA","terminals":4,"replaces":"YTX12S; YTX14S"},"MBTX14AU":{"voltage":12,"ah":16.5,"cca":250,"weight":"5,0 kg","dims":"135 x 90 x 168 mm","spacer":"Fundo 1 = 8 mm","terminals":4,"replaces":"YTX14AH; YTX14AHBS; YTX14AHLBS; YB14A1; YB14A2; YB14AA; YB14AA1; YB14AA2; YB14B1; YB14B2; YB14LA1; YB14LA2; YB14LB1; YB14LB2; YB14LA2S; SYB14LA2; SYB14LB2; 12N143A; 12N143B"},"MBTX16U":{"voltage":12,"ah":19,"cca":245,"weight":"5,6 kg","dims":"151 x 87 x 161 mm","spacer":"NA","terminals":4,"replaces":"YTX16BS; YTX16BS1; YTX20A-BS; YTX20CHBS"},"MBTZ10S":{"voltage":12,"ah":8.6,"cca":165,"weight":"2,9 kg","dims":"151 x 87 x 95 mm","spacer":"NA","terminals":4,"replaces":"YTZ10S"},"MBTZ7S":{"voltage":12,"ah":6.5,"cca":100,"weight":"2,1 kg","dims":"114 x 70 x 107 mm","spacer":"NA","terminals":2,"replaces":"YTX5L-BS; YTZ6S; YTZ7S"},"MBTX9U":{"voltage":12,"ah":10.5,"cca":160,"weight":"3,4 kg","dims":"151 x 87 x 105 mm","spacer":"NA","terminals":4,"replaces":"YTX9BS; YT12ABS"},"MBT9B4":{"voltage":12,"ah":9,"cca":140,"weight":"2,82 kg","dims":"150 x 70 x 105 mm","spacer":"NA","terminals":2,"replaces":"YT9BBS; CT9B4"},"MTZ5BR":{"voltage":12,"ah":4.2,"cca":70,"weight":"1,6 kg","dims":"113 x 70 x 85 mm","spacer":"NA","terminals":2,"replaces":"YB4L-A; YB4L-B; YTX4L-BS"},"MTX5L":{"voltage":12,"ah":5,"cca":70,"weight":"1,6 kg","dims":"113 x 70 x 106 mm","spacer":"NA","terminals":2,"replaces":"YTZ7S; YTX5L-BS"},"MTX5AL":{"voltage":12,"ah":5,"cca":85,"weight":"1,95 kg","dims":"120 x 59 x 131 mm","spacer":"NA","terminals":2,"replaces":"12N5-3B; YB5AL-B"},"MTZ6S":{"voltage":12,"ah":6,"cca":85,"weight":"1,97 kg","dims":"113 x 70 x 106 mm","spacer":"NA","terminals":2,"replaces":"YTZ7S; YTX5L-BS; YTZ6V"},"MTX7L":{"voltage":12,"ah":7,"cca":105,"weight":"2,5 kg","dims":"113 x 70 x 133 mm","spacer":"NA","terminals":2,"replaces":"YTX7L-BS"},"MTX7A":{"voltage":12,"ah":7,"cca":110,"weight":"2,5 kg","dims":"151 x 88 x 95 mm","spacer":"NA","terminals":2,"replaces":"YTX7A-BS"},"MTX9A":{"voltage":12,"ah":9,"cca":140,"weight":"3,05 kg","dims":"151 x 88 x 107 mm","spacer":"NA","terminals":2,"replaces":"YTX9-BS"},"MPLXKTM16-P":{"voltage":12,"ah":2.2,"cca":165,"weight":"500 g","dims":"86 x 46 x 85 mm","spacer":"NA","terminals":2,"replaces":""},"MPLXHK-P":{"voltage":12,"ah":2.2,"cca":165,"weight":"430 g","dims":"105 x 47 x 85 mm","spacer":"NA","terminals":2,"replaces":""},"MLTZ14S-HP":{"voltage":12,"ah":8,"cca":560,"weight":"","dims":"151 x 87 x 110 mm","spacer":"NA","terminals":4,"replaces":"MBTZ14S; MBTX12U-HD; YTZ12S; YTZ14S; YB12BB2; YTX12BS; YTX12; YTX15; YTX15L; YTX15L-BS"},"MLX20UHD-HP":{"voltage":12,"ah":18,"cca":800,"weight":"","dims":"166 x 126 x 175 mm","spacer":"NA","terminals":4,"replaces":"MBTX20U-HD; YTX20BS; YTX20HBS; YTX20LBS; GYZ20L; GYZ20HL; YB16A; YB16A2; YB16B; SYB16LB; GT16-BS; CTX19L-BS; CTX19-BS"},"MLX30UHD-HP":{"voltage":12,"ah":8,"cca":720,"weight":"","dims":"175 x 87 x 155 mm","spacer":"NA","terminals":4,"replaces":"MBTX30U-HD; Y60N24ALB; Y60N24LA; 12N243; 12N243A; GYZ32HL; 53030; YIX30L; YB30LB; YB30CLB; Y60N24A"},"MBTX12U-HD":{"voltage":12,"ah":14,"cca":210,"weight":"4,4 kg","dims":"151 x 87 x 130 mm","spacer":"Fundo 1 = 5 mm + Fundo 2 = 10 mm","terminals":4,"replaces":"YB12BB2; YTX12BS; YTX14BS; YTX14HBS; YTX14LBS; KMX14BS; YTX15L-BS"},"MBTX20U-HD":{"voltage":12,"ah":21,"cca":320,"weight":"6,6 kg","dims":"175 x 100 x 155 mm","spacer":"Fundo 1 = 20 mm; Lateral 1 = 13 mm","terminals":4,"replaces":"12N163A; 12N163B; 12N164A; 12N164B; YTX20BS; YTX20HBS; YTX20LBS; YTX20HLBBS; YB16A; YB16A2; YB16B; YB16B2; SYB16LB; YB16LA; YB16LB; GT16L-BS; GT16-BS; CTX19L-BS; CTX19-BS; GYZ20L; GYZ20HL"},"MBTX30U-HD":{"voltage":12,"ah":33,"cca":450,"weight":"9,70 kg","dims":"166 x 126 x 175 mm","spacer":"Fundo = 17 mm","terminals":4,"replaces":"Y60N24A; Y60N24ALB; Y60N24LA; Y60N24LA2; 12N243; 12N243A; 12N244; 12N244A; YIX30L; YB30LB; YB30CLB; Y60N30LA; Y60N30LB; 53030"}};

function CloudAdmin({ data, updateData, showToast }) {
  const [log,    setLog]    = useState([]);
  const [status, setStatus] = useState("idle"); // idle | running | done | error

  function add(msg, type = "info") {
    setLog(l => [...l, { msg, type }]);
  }

  async function runDiag() {
    setStatus("running"); setLog([]);
    try {
      add("🔍 Conectando ao JSONBin (main)...");
      const res = await fetch(BIN_URL + "/latest", { headers: { "X-Master-Key": MASTER_KEY } });
      if (!res.ok) { add("❌ Falha HTTP " + res.status, "error"); setStatus("error"); return; }
      const rec = (await res.json()).record;

      add("✅ Main bin OK", "ok");
      add("🔋 batteries: " + (rec.batteries?.length ?? 0), rec.batteries?.length ? "ok" : "error");
      add("🔗 compat2: "   + (rec.compat2?.length   ?? 0), rec.compat2?.length ? "ok" : "error");
      add("🖼️  _logo: "    + (rec._logo ? "presente" : "vazio"), rec._logo ? "ok" : "info");

      const kb = (JSON.stringify(rec).length / 1024).toFixed(1);
      add("📦 Tamanho main bin: " + kb + " KB", parseFloat(kb) < 200 ? "ok" : "warn");

      const semSpecs = (rec.batteries||[]).filter(b => !b.weight || !b.dims);
      add("⚙️  sem specs: " + semSpecs.length + " baterias", semSpecs.length ? "warn" : "ok");

      // Check dealers bin
      const dealersBinId = localStorage.getItem(DEALERS_BIN_KEY);
      if (!dealersBinId) {
        add("🏪 Bin de dealers: não criado ainda — importe revendas para criar automaticamente", "warn");
      } else {
        add("🏪 Bin de dealers ID: " + dealersBinId, "ok");
        const dr = await fetch(`https://api.jsonbin.io/v3/b/${dealersBinId}/latest`, { headers: { "X-Master-Key": MASTER_KEY } });
        if (!dr.ok) { add("❌ Dealers bin falhou HTTP " + dr.status, "error"); }
        else {
          const drec = (await dr.json()).record;
          const dCount = drec.dealers?.length ?? 0;
          add("🏪 dealers: " + dCount, dCount > 0 ? "ok" : "warn");
          const dkb = (JSON.stringify(drec).length / 1024).toFixed(1);
          add("📦 Tamanho dealers bin: " + dkb + " KB", "info");
          if (dCount === 0) add("⚠️  DEALERS AUSENTES — reimporte na aba Revendas!", "warn");
        }
      }
      setStatus("done");
    } catch(e) { add("❌ " + e.message, "error"); setStatus("error"); }
  }

  async function runRepair() {
    setStatus("running"); setLog([]);
    try {
      add("🔍 Buscando dados do JSONBin...");
      const res = await fetch(BIN_URL + "/latest", { headers: { "X-Master-Key": MASTER_KEY } });
      if (!res.ok) { add("❌ Falha HTTP " + res.status, "error"); setStatus("error"); return; }
      const rec = (await res.json()).record;
      add("✅ Dados carregados: " + (rec.batteries?.length ?? 0) + " baterias", "ok");

      // Apply specs to all batteries
      let specCount = 0;
      const batteries = (rec.batteries||[]).map(b => {
        const s = CLOUD_SPECS[b.code];
        if (s) { specCount++; return { ...b, ...s, image: b.image || "", id: b.id }; }
        return b;
      });
      add("⚙️  Specs aplicados: " + specCount + " baterias", "ok");

      const payload = {
        batteries,
        compat2:  rec.compat2  || [],
        _logo:    rec._logo    || "",
      };

      const kb = (JSON.stringify(payload).length / 1024).toFixed(1);
      add("📦 Payload main: " + kb + " KB (sem dealers)");
      if (parseFloat(kb) > 490) { add("❌ Payload muito grande!", "error"); setStatus("error"); return; }

      add("☁️  Salvando main bin...");
      const put = await fetch(BIN_URL, {
        method: "PUT",
        headers: { "Content-Type": "application/json", "X-Master-Key": MASTER_KEY },
        body: JSON.stringify(payload),
      });
      if (!put.ok) { add("❌ Erro ao salvar main: " + put.status, "error"); setStatus("error"); return; }
      add("✅ Main bin atualizado!", "ok");

      // Save dealers to dealers bin if we have them locally
      if (data.dealers?.length > 0) {
        add("🏪 Salvando " + data.dealers.length + " dealers no bin separado...");
        const dok = await publishDealers(data.dealers);
        add(dok ? "✅ Dealers salvos!" : "❌ Falha ao salvar dealers", dok ? "ok" : "error");
      } else {
        add("⚠️  Sem dealers locais para salvar. Importe na aba Revendas.", "warn");
      }

      add("🎉 Concluído!", "ok");
      const newData = { ...data, batteries };
      updateData(newData);
      showToast("☁️ JSONBin sincronizado!");
      setStatus("done");
    } catch(e) { add("❌ " + e.message, "error"); setStatus("error"); }
  }

  async function runForceDealers() {
    setStatus("running"); setLog([]);
    if (!data.dealers?.length) {
      add("❌ Sem dealers carregados. Importe o CSV/XLSX na aba Revendas primeiro.", "error");
      setStatus("error"); return;
    }
    add("🏪 Forçando save de " + data.dealers.length + " dealers...");
    const ok = await publishDealers(data.dealers);
    if (ok) {
      add("✅ " + data.dealers.length + " dealers salvos na nuvem!", "ok");
      const binId = localStorage.getItem(DEALERS_BIN_KEY);
      if (binId) add("🔑 Dealers Bin ID: " + binId, "info");
    } else {
      add("❌ Falha ao salvar dealers. Verifique o console.", "error");
    }
    setStatus("done");
  }

  const C = { info:"var(--mut)", ok:"#4ade80", warn:"#facc15", error:"#f87171" };
  const isRunning = status === "running";

  return (
    <div style={{ padding:24, maxWidth:600 }}>
      <div style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:800, textTransform:"uppercase", letterSpacing:1, color:"var(--y)", marginBottom:4 }}>
        ☁️ Cloud / JSONBin
      </div>
      <div style={{ fontSize:12, color:"var(--mut)", marginBottom:24 }}>
        Dois bins: <strong style={{color:"var(--y)"}}>main</strong> (baterias + compat) e <strong style={{color:"var(--y)"}}>dealers</strong> (revendas) — separados para evitar limite de tamanho.<br/>
        Main Bin: <span style={{ color:"var(--y)" }}>{BIN_ID}</span>
      </div>

      <div style={{ display:"flex", gap:10, marginBottom:10, flexWrap:"wrap" }}>
        <button onClick={runDiag} disabled={isRunning}
          style={{ flex:1, minWidth:140, padding:"10px 0", background:"transparent", border:"1px solid var(--bd)",
            borderRadius:6, color:"var(--fg)", fontSize:13, cursor: isRunning ? "not-allowed" : "pointer" }}>
          🔍 Diagnosticar
        </button>
        <button onClick={runRepair} disabled={isRunning}
          style={{ flex:1, minWidth:140, padding:"10px 0", background:"var(--y)", border:"none",
            borderRadius:6, color:"#000", fontSize:13, fontWeight:700, cursor: isRunning ? "not-allowed" : "pointer" }}>
          🔧 Reparar specs
        </button>
        <button onClick={runForceDealers} disabled={isRunning}
          style={{ flex:1, minWidth:140, padding:"10px 0", background:"#1d4ed8", border:"none",
            borderRadius:6, color:"#fff", fontSize:13, fontWeight:700, cursor: isRunning ? "not-allowed" : "pointer" }}>
          🏪 Forçar save dealers
        </button>
      </div>

      {log.length > 0 && (
        <div style={{ background:"var(--s1)", border:"1px solid var(--bd)", borderRadius:8, padding:16, marginTop:10 }}>
          {log.map((l,i) => (
            <div key={i} style={{ color: C[l.type], fontSize:13, lineHeight:2, fontFamily:"monospace" }}>
              {l.msg}
            </div>
          ))}
        </div>
      )}

      {status === "done" && (
        <div style={{ marginTop:16, padding:12, background:"var(--s1)", border:"1px solid var(--bd)", borderRadius:8, fontSize:12, color:"var(--mut)" }}>
          💡 Se dealers aparecem 0: vá na aba <strong style={{color:"var(--y)"}}>Revendas</strong>, importe o CSV/XLSX e volte aqui → <strong style={{color:"var(--y)"}}>Forçar save dealers</strong>.
        </div>
      )}
    </div>
  );
}

function GapsAdmin({ data }) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("brand"); // brand|model
  const [filter, setFilter] = useState("all");   // all|honda|yamaha...

  // Compute gaps: motos in compatibility with no matching battery
  const gaps = useMemo(() => {
    const seen = new Map();
    data.compatibility.forEach(c => {
      const hasBattery = data.batteries.some(b => b.id === c.batteryId);
      if (!hasBattery) {
        const key = `${c.brand}|${c.model}|${c.year}`;
        if (!seen.has(key)) seen.set(key, { brand: c.brand, model: c.model, year: c.year });
      }
    });
    return [...seen.values()];
  }, [data]);

  // Also compute motos with battery but battery has no image (secondary insight)
  const noImage = useMemo(() => {
    const seen = new Map();
    data.compatibility.forEach(c => {
      const bat = data.batteries.find(b => b.id === c.batteryId);
      if (bat && !bat.image) {
        const key = bat.code;
        if (!seen.has(key)) seen.set(key, bat);
      }
    });
    return [...seen.values()];
  }, [data]);

  const brands = useMemo(() => {
    const b = [...new Set(gaps.map(g => g.brand))].sort();
    return b;
  }, [gaps]);

  const filtered = useMemo(() => {
    let list = gaps;
    if (filter !== "all") list = list.filter(g => g.brand === filter);
    if (search.trim()) {
      const q = search.trim().toUpperCase();
      list = list.filter(g =>
        g.brand.toUpperCase().includes(q) || g.model.toUpperCase().includes(q)
      );
    }
    if (sortBy === "brand") list = [...list].sort((a,b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
    else                    list = [...list].sort((a,b) => a.model.localeCompare(b.model));
    return list;
  }, [gaps, filter, search, sortBy]);

  // Group by brand for display
  const byBrand = useMemo(() => {
    const g = {};
    filtered.forEach(m => { g[m.brand] || (g[m.brand] = []); g[m.brand].push(m); });
    return g;
  }, [filtered]);

  function exportCSV() {
    const rows = [["Marca","Modelo","Ano"]];
    gaps.forEach(g => rows.push([g.brand, g.model, g.year || ""]));
    const csv = rows.map(r => r.map(v => `"${v}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type:"text/csv;charset=utf-8" }));
    a.download = "motobatt_gaps.csv";
    a.click();
  }

  return (
    <div style={{ padding:"20px 20px 40px" }}>
      {/* Header */}
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:20, flexWrap:"wrap", gap:12 }}>
        <div>
          <div style={{ fontFamily:"var(--fd)", fontSize:20, fontWeight:900, color:"var(--txt)", textTransform:"uppercase", letterSpacing:1 }}>
            🔍 Relatório de Gaps
          </div>
          <div style={{ fontSize:12, color:"var(--mut)", marginTop:4 }}>
            Motos cadastradas <strong style={{color:"#ff6464"}}>sem bateria compatível</strong> — oportunidades de expansão do catálogo
          </div>
        </div>
        <button onClick={exportCSV}
          style={{ padding:"8px 16px", borderRadius:8, border:"1px solid var(--bd)", background:"var(--s2)",
                   color:"var(--txt)", cursor:"pointer", fontSize:12, fontWeight:700, fontFamily:"var(--fb)",
                   display:"flex", alignItems:"center", gap:6 }}>
          ⬇ Exportar CSV
        </button>
      </div>

      {/* Summary cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(140px,1fr))", gap:12, marginBottom:20 }}>
        {[
          ["Total de Gaps",    gaps.length,    "#ff6464", "🔍"],
          ["Marcas afetadas",  brands.length,  "#F5C200", "🏍"],
          ["Sem imagem",       noImage.length, "#4FC3F7", "🖼"],
          ["Com bateria",      [...new Set(data.compatibility.filter(c => data.batteries.some(b=>b.id===c.batteryId)).map(c=>`${c.brand}|${c.model}|${c.year}`))].length, "#69F0AE", "✅"],
        ].map(([lbl, val, color, icon]) => (
          <div key={lbl} style={{ background:"var(--s1)", border:"1px solid var(--bd)", borderRadius:12, padding:"14px 16px" }}>
            <div style={{ fontSize:20, marginBottom:4 }}>{icon}</div>
            <div style={{ fontFamily:"var(--fd)", fontSize:26, fontWeight:900, color, lineHeight:1 }}>{val}</div>
            <div style={{ fontSize:11, color:"var(--mut)", marginTop:4 }}>{lbl}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap", alignItems:"center" }}>
        <input
          placeholder="Buscar marca ou modelo..."
          value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex:1, minWidth:200, padding:"8px 12px", borderRadius:8, border:"1px solid var(--bd)",
                   background:"var(--s2)", color:"var(--txt)", fontSize:12, fontFamily:"var(--fb)" }}
        />
        <select value={filter} onChange={e => setFilter(e.target.value)}
          style={{ padding:"8px 12px", borderRadius:8, border:"1px solid var(--bd)", background:"var(--s2)",
                   color:"var(--txt)", fontSize:12, fontFamily:"var(--fb)", cursor:"pointer" }}>
          <option value="all">Todas as marcas ({brands.length})</option>
          {brands.map(b => <option key={b} value={b}>{b} ({gaps.filter(g=>g.brand===b).length})</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          style={{ padding:"8px 12px", borderRadius:8, border:"1px solid var(--bd)", background:"var(--s2)",
                   color:"var(--txt)", fontSize:12, fontFamily:"var(--fb)", cursor:"pointer" }}>
          <option value="brand">Ordenar por marca</option>
          <option value="model">Ordenar por modelo</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign:"center", padding:"48px 0", color:"var(--mut)" }}>
          <div style={{ fontSize:32, marginBottom:12 }}>🎉</div>
          <div style={{ fontSize:16, fontWeight:700, color:"var(--txt)" }}>Nenhum gap encontrado!</div>
          <div style={{ fontSize:12, marginTop:6 }}>Todas as motos cadastradas têm bateria compatível.</div>
        </div>
      ) : (
        <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
          {Object.keys(byBrand).sort().map(brand => (
            <div key={brand} style={{ background:"var(--s1)", border:"1px solid var(--bd)", borderRadius:12, overflow:"hidden" }}>
              {/* Brand header */}
              <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 16px",
                            background:"rgba(255,100,100,.06)", borderBottom:"1px solid var(--bd)" }}>
                <BrandLogo brand={brand} size={20}/>
                <span style={{ fontWeight:800, fontSize:13, color:"#ff8080", fontFamily:"var(--fd)", textTransform:"uppercase", letterSpacing:.5 }}>{brand}</span>
                <span style={{ fontSize:11, color:"var(--dim)", marginLeft:"auto",
                               background:"rgba(255,100,100,.15)", color:"#ff6464",
                               padding:"2px 8px", borderRadius:10, fontWeight:700 }}>
                  {byBrand[brand].length} sem bateria
                </span>
              </div>
              {/* Models */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(200px,1fr))" }}>
                {byBrand[brand].map((m, i) => (
                  <div key={i} style={{ padding:"8px 16px 8px 48px", borderBottom: i < byBrand[brand].length-1 ? "1px solid rgba(255,255,255,.04)" : "none",
                                        fontSize:12, color:"var(--txt)", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                    <span>{m.model}</span>
                    {m.year && <span style={{ color:"var(--mut)", fontSize:11 }}>{m.year}</span>}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Secondary: batteries without image */}
      {noImage.length > 0 && (
        <div style={{ marginTop:32 }}>
          <div style={{ fontFamily:"var(--fd)", fontSize:16, fontWeight:900, color:"var(--txt)", textTransform:"uppercase", letterSpacing:1, marginBottom:12 }}>
            🖼 Baterias sem imagem ({noImage.length})
          </div>
          <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
            {noImage.map(b => (
              <span key={b.id} style={{ padding:"4px 12px", borderRadius:20, border:"1px solid var(--bd)",
                                        background:"rgba(79,195,247,.08)", color:"#4FC3F7",
                                        fontSize:12, fontWeight:700, fontFamily:"var(--fd)" }}>
                {b.code}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function AdminView({ data, updateData, showToast, updateLogo, currentLogo, onLogout }) {
  const [tab,      setTab]      = useState("compat");
  const [clearing, setClearing] = useState(false);
  const [uploading,setUploading]= useState(false);
  const jsonRef  = useRef(null);

  const counts = useMemo(() => {
    const withBattery = new Set(data.compatibility.map(c => `${c.brand}|${c.model}|${c.year}`));
    const allMotos    = [...new Set(data.compatibility.map(c => `${c.brand}|${c.model}|${c.year}`))];
    // gaps = motos that appear in compat but have no valid batteryId mapping
    const gaps = data.compatibility.filter(c => !data.batteries.find(b => b.id === c.batteryId));
    const uniqueGapMotos = [...new Map(gaps.map(c => [`${c.brand}|${c.model}|${c.year}`, c])).values()];
    return {
      compat:    data.compatibility.length,
      batteries: data.batteries.length,
      dealers:   data.dealers.length,
      gaps:      uniqueGapMotos.length,
    };
  }, [data]);

  function importJSON(e) {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const j = JSON.parse(ev.target.result);
        const next = { ...data };
        const parts = [];
        if (Array.isArray(j.batteries))     { next.batteries     = j.batteries;     parts.push(`${j.batteries.length} baterias`); }
        if (Array.isArray(j.compatibility)) { next.compatibility = j.compatibility; parts.push(`${j.compatibility.length} compatibilidades`); }
        if (Array.isArray(j.dealers))       { next.dealers       = j.dealers;       parts.push(`${j.dealers.length} revendas`); }
        if (!parts.length) { showToast("Nenhum dado reconhecido","err"); return; }
        updateData(next); showToast("✅ Importado: " + parts.join(", ") + "!");
      } catch(ex) { showToast("Erro JSON: " + ex.message,"err"); }
    };
    reader.readAsText(file, "UTF-8");
    e.target.value = "";
  }

  function exportJSON() {
    try {
      const blob = new Blob([JSON.stringify({ batteries:data.batteries, compatibility:data.compatibility, dealers:data.dealers }, null, 2)], { type:"application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "motobatt-dados.json"; a.click();
      URL.revokeObjectURL(a.href);
      showToast("✅ Exportado!");
    } catch(ex) { showToast("Erro: "+ex.message,"err"); }
  }

  async function uploadLogo(e) {
    const file = e.target.files[0]; if (!file) return;
    setUploading(true);
    try { const url = await uploadImage(file); updateLogo(url); showToast("✅ Logo atualizada!"); }
    catch(ex) { showToast("Erro upload: "+ex.message,"err"); }
    finally { setUploading(false); e.target.value=""; }
  }

  const TABS = [["compat","Compatibilidades"],["batteries","Baterias"],["dealers","Revendas"],["gaps","🔍 Gaps"],["cloud","☁️ Cloud"],["config","⚙ Config"],["security","🔑 Senha"]];

  return (
    <div className="admin">
      <div className="admin-tabs">
        {TABS.map(([key,lbl]) => (
          <button key={key} className={`tab ${tab === key ? "on" : ""}`} onClick={() => { setTab(key); setClearing(false); }}>
            {lbl} {counts[key] !== undefined && tab === key && <span style={{ opacity:.6, fontWeight:400 }}>({counts[key]})</span>}
          </button>
        ))}

        {["compat","batteries","dealers"].includes(tab) && counts[tab === "compat" ? "compat" : tab] > 0 && (
          clearing
            ? <div style={{ display:"flex", gap:6, alignItems:"center", marginLeft:8 }}>
                <span style={{ fontSize:11, color:"var(--mut)" }}>Remover tudo?</span>
                <button onClick={() => { updateData({...data,[tab==="compat"?"compatibility":tab]:[]}); showToast("Removido!"); setClearing(false); }} style={{ padding:"5px 12px", borderRadius:6, border:"none", cursor:"pointer", background:"#ff4d4d", color:"#fff", fontFamily:"var(--fb)", fontSize:11, fontWeight:700 }}>Sim</button>
                <button onClick={() => setClearing(false)} style={{ padding:"5px 10px", borderRadius:6, border:"1px solid var(--bd)", background:"transparent", color:"var(--mut)", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11 }}>Não</button>
              </div>
            : <button onClick={() => setClearing(true)} style={{ marginLeft:6, padding:"6px 11px", borderRadius:7, border:"1px solid #ff4d4d", background:"transparent", color:"#ff6b6b", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>
                🗑 Limpar {tab === "compat" ? "compatibilidades" : tab === "batteries" ? "baterias" : "revendas"}
              </button>
        )}

        <div style={{ marginLeft:"auto", display:"flex", gap:6, alignItems:"center", flexShrink:0 }}>
          <button onClick={async()=>{ const ok=await publishCloud(data); showToast(ok?"✅ Re-publicado!":"Erro ao publicar",ok?"":"err"); }} style={{ padding:"6px 11px", borderRadius:7, border:"1px solid #f59e0b", background:"transparent", color:"#f59e0b", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>🔄 Re-publicar</button>
          <button onClick={exportJSON} style={{ padding:"6px 11px", borderRadius:7, border:"1px solid #22c55e", background:"transparent", color:"#22c55e", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>⬇ JSON</button>
          <button onClick={() => jsonRef.current?.click()} style={{ padding:"6px 11px", borderRadius:7, border:"1px solid #60a5fa", background:"transparent", color:"#60a5fa", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>⬆ JSON</button>
          <input ref={jsonRef} type="file" accept=".json" style={{ display:"none" }} onChange={importJSON}/>
          <button onClick={onLogout} style={{ padding:"6px 11px", borderRadius:7, border:"1px solid #ff6b6b", background:"transparent", color:"#ff6b6b", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:700, whiteSpace:"nowrap" }}>Sair ↩</button>
        </div>
      </div>

      <div className="admin-content">
        {tab === "compat"    && <CompatAdmin    data={data} updateData={updateData} showToast={showToast}/>}
        {tab === "batteries" && <BatteriesAdmin data={data} updateData={updateData} showToast={showToast}/>}
        {tab === "dealers"   && <DealersAdmin   data={data} updateData={updateData} showToast={showToast}/>}
        {tab === "gaps"      && <GapsAdmin      data={data}/>}
        {tab === "cloud"     && <CloudAdmin     data={data} updateData={updateData} showToast={showToast}/>}
        {tab === "security"  && <SecurityAdmin  showToast={showToast}/>}
        {tab === "config" && (
          <div style={{ padding:24, maxWidth:600 }}>
            <div style={{ fontFamily:"var(--fd)", fontSize:18, fontWeight:800, textTransform:"uppercase", letterSpacing:1, marginBottom:4 }}>Logo do App</div>
            <div style={{ color:"var(--mut)", fontSize:12, marginBottom:16 }}>PNG, JPG ou SVG · fundo transparente recomendado</div>
            <div style={{ display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
              <div style={{ background:"var(--s2)", borderRadius:10, padding:"12px 20px", border:"1px solid var(--bd)" }}>
                <img src={currentLogo} alt="Logo" style={{ height:44, objectFit:"contain", maxWidth:220, display:"block" }}/>
              </div>
              <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                <label style={{ display:"inline-flex", alignItems:"center", gap:7, padding:"9px 18px", borderRadius:8, cursor:"pointer", background:"var(--y)", color:"#000", fontFamily:"var(--fb)", fontSize:12, fontWeight:700, textTransform:"uppercase", letterSpacing:1 }}>
                  {uploading ? "⏳ Enviando..." : "📁 Trocar Logo"}
                  <input type="file" accept="image/*" style={{ display:"none" }} onChange={uploadLogo} disabled={uploading}/>
                </label>
                <button onClick={() => updateLogo(LOGO_DEFAULT)} style={{ padding:"7px 14px", borderRadius:7, border:"1px solid var(--bd)", background:"transparent", color:"var(--mut)", cursor:"pointer", fontFamily:"var(--fb)", fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:1 }}>↩ Resetar padrão</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── LOADING SCREEN ─────────────────────────────────────────────────── */
const BOOT_CSS = `
  @keyframes bolt-drop  { 0%{transform:translateY(-40px) scaleY(.7);opacity:0} 40%{transform:translateY(4px) scaleY(1.05);opacity:1} 60%{transform:translateY(-6px) scaleY(.97)} 80%{transform:translateY(2px) scaleY(1.01)} 100%{transform:translateY(0) scaleY(1);opacity:1} }
  @keyframes bolt-glow  { 0%,100%{filter:drop-shadow(0 0 8px #F5C200) drop-shadow(0 0 20px #F5C20088)} 50%{filter:drop-shadow(0 0 18px #F5C200) drop-shadow(0 0 48px #F5C200bb)} }
  @keyframes ring-pulse { 0%{transform:scale(.6);opacity:.8} 100%{transform:scale(2.2);opacity:0} }
  @keyframes sparks-spin{ from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes fade-in-up { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
  @keyframes bar-fill   { 0%{width:0%} 20%{width:25%} 50%{width:60%} 80%{width:85%} 100%{width:100%} }
  @keyframes dot-pulse  { 0%,80%,100%{opacity:.2;transform:scale(.8)} 40%{opacity:1;transform:scale(1.2)} }
  .loader-bolt  { animation: bolt-drop .6s cubic-bezier(.22,1,.36,1) forwards, bolt-glow 1.8s ease-in-out .6s infinite }
  .loader-ring  { animation: ring-pulse 1.6s ease-out infinite }
  .loader-ring2 { animation: ring-pulse 1.6s ease-out .5s infinite }
  .loader-sparks{ animation: sparks-spin 3s linear infinite }
  .loader-text  { animation: fade-in-up .5s ease .8s both }
  .loader-bar   { animation: bar-fill 2.4s cubic-bezier(.4,0,.2,1) forwards }
  .loader-dot1  { animation: dot-pulse 1.2s ease-in-out 0s infinite }
  .loader-dot2  { animation: dot-pulse 1.2s ease-in-out .2s infinite }
  .loader-dot3  { animation: dot-pulse 1.2s ease-in-out .4s infinite }
`;

function LoadingScreen() {
  return (
    <>
      <style>{BOOT_CSS}</style>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", height:"100vh", background:"#0a0a0a", flexDirection:"column", overflow:"hidden", position:"relative" }}>
        <div style={{ position:"absolute", inset:0, opacity:.04, backgroundImage:"linear-gradient(#F5C200 1px,transparent 1px),linear-gradient(90deg,#F5C200 1px,transparent 1px)", backgroundSize:"40px 40px" }}/>
        <div style={{ position:"absolute", width:320, height:320, borderRadius:"50%", background:"radial-gradient(circle,#F5C20022 0%,transparent 70%)", top:"50%", left:"50%", transform:"translate(-50%,-50%)" }}/>
        <div style={{ position:"relative", width:160, height:160, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div className="loader-ring"  style={{ position:"absolute", width:120, height:120, borderRadius:"50%", border:"1.5px solid #F5C20066" }}/>
          <div className="loader-ring2" style={{ position:"absolute", width:120, height:120, borderRadius:"50%", border:"1.5px solid #F5C20044" }}/>
          <div className="loader-sparks" style={{ position:"absolute", width:130, height:130 }}>
            {[0,60,120,180,240,300].map(deg => (
              <div key={deg} style={{ position:"absolute", top:"50%", left:"50%", width:4, height:4, borderRadius:"50%", background:deg%120===0?"#F5C200":"#F5C20055", transform:`rotate(${deg}deg) translateX(65px) translateY(-50%)`, boxShadow:deg%120===0?"0 0 6px #F5C200":"none" }}/>
            ))}
          </div>
          <div className="loader-bolt" style={{ position:"relative", zIndex:2 }}>
            <svg width="52" height="52" viewBox="0 0 24 24" fill="#F5C200"><path d="M13 2L4.09 12.97H11L10 22L20.09 11H13Z"/></svg>
          </div>
        </div>
        <div className="loader-text" style={{ marginTop:24, textAlign:"center" }}>
          <div style={{ fontFamily:"Arial Black,Arial,sans-serif", fontWeight:900, fontSize:22, letterSpacing:6, color:"#F5C200", textTransform:"uppercase" }}>MOTOBATT</div>
          <div style={{ fontSize:11, color:"#555", letterSpacing:3, textTransform:"uppercase", marginTop:4 }}>Compatibilidade de Baterias</div>
        </div>
        <div className="loader-text" style={{ marginTop:28, width:200 }}>
          <div style={{ height:2, background:"#1a1a1a", borderRadius:2, overflow:"hidden" }}>
            <div className="loader-bar" style={{ height:"100%", background:"linear-gradient(90deg,#F5C200,#ffe066)", borderRadius:2 }}/>
          </div>
        </div>
        <div style={{ display:"flex", gap:6, marginTop:16 }}>
          {["loader-dot1","loader-dot2","loader-dot3"].map(cls => (
            <div key={cls} className={cls} style={{ width:5, height:5, borderRadius:"50%", background:"#F5C200" }}/>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── APP ────────────────────────────────────────────────────────────── */
export default function App() {
  const [view,    setView]    = useState("search");
  const [data,    setData]    = useState(null);
  const [toast,   setToast]   = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [logo,    setLogo]    = useState(() => { try { return localStorage.getItem("mb_logo") || LOGO_DEFAULT; } catch { return LOGO_DEFAULT; } });

  useEffect(() => {
    loadData().then(d => {
      setData(d);
      if (d?._logo) {
        setLogo(d._logo);
        try { localStorage.setItem("mb_logo", d._logo); } catch {}
      }
    });
  }, []);

  function showToast(msg, type = "ok") {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2600);
  }

  const updateData = useCallback(async (next, toastMsg) => {
    setData(next);
    const ok = await syncData(next);
    if (ok === false) {
      const kb = (JSON.stringify(next).length / 1024).toFixed(0);
      showToast(`⚠️ Falha ao salvar na nuvem (${kb}KB). Tente novamente.`, "err");
    } else if (toastMsg) {
      showToast(toastMsg);
    }
  }, [showToast]);

  const updateLogo = useCallback(async (url, d) => {
    setLogo(url);
    try { localStorage.setItem("mb_logo", url); } catch {}
    await syncData({ ...(d || data), _logo: url });
  }, [data]);

  if (!data) return <LoadingScreen/>;

  return (
    <>
      <style>{APP_CSS}</style>
      <div style={{ minHeight:"100vh", height:"100vh", display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* HEADER */}
        <header className="hdr">
          <div className="logo" onClick={() => setView("search")} style={{ cursor:"pointer" }}>
            <img src={logo} alt="Motobatt" style={{ height:34, objectFit:"contain", maxWidth:160, filter:"drop-shadow(0 0 10px rgba(245,194,0,0.3))" }}/>
          </div>
          <nav className="nav">
            <button className={`nvbtn ${view === "search"  ? "on" : ""}`} onClick={() => setView("search")}>
              <SearchIcon size={11}/> Buscar
            </button>

            <div className="nav-sep"/>
            <button className={`nvbtn ${view === "catalog" ? "on" : ""}`} onClick={() => setView("catalog")}>
              📦 Catálogo
            </button>
            <div className="nav-sep"/>
            <button className={`nvbtn ${view === "compare" ? "on" : ""}`} onClick={() => setView("compare")} title="Comparar baterias">
              ⚡ Comparar
            </button>
            <div className="nav-sep"/>
            <button className={`nvbtn ${view === "admin" || view === "login" ? "on" : ""}`} onClick={() => setView(isAdmin ? "admin" : "login")}>
              <SettingsIcon size={11}/> Admin
            </button>
          </nav>
        </header>

        {/* VIEWS */}
        <div className="page-content">
          {view === "search"  && <SearchView  data={data}/>}
          
          {view === "catalog" && <CatalogView data={data}/>}
          {view === "compare" && <CompareView data={data}/>}
          {view === "login"   && <LoginView   onSuccess={() => { setIsAdmin(true); setView("admin"); }}/>}
          {view === "admin"   && <AdminView   data={data} updateData={updateData} showToast={showToast} updateLogo={url => updateLogo(url, data)} currentLogo={logo} onLogout={() => { setIsAdmin(false); setView("search"); }}/>}
        </div>
      </div>

      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === "ok" ? "✅" : "❌"} {toast.msg}
        </div>
      )}
    </>
  );
}
