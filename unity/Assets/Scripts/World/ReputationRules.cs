using System;
using System.Collections.Generic;
namespace AnotherWorld.World
{
    public enum ReputationAction { Kindness, Monster, Assault, Knockout, Theft, Destruction }
    public sealed class ReputationRules
    {
        public int Score { get; private set; }
        readonly Dictionary<int,double> assaults=new Dictionary<int,double>();
        public string Title=>Score==-1000?"Demon":Score==1000?"Saint":Score<0?"Unfavorable":Score>0?"Favorable":"Neutral";
        public int Favor(bool yabatan)=>yabatan?-Score:Score;
        public string Standing(bool yabatan){int n=Favor(yabatan);return n==0?"Neutral":n<0?(n<=-500?"Feared":"Unfavorable"):n>=1000?"Revered":n>=500?"Trusted friend":"Friend";}
        public void Restore(int score){Score=Math.Max(-1000,Math.Min(1000,score));assaults.Clear();}
        public int Record(ReputationAction action,int subject=0,double now=0)
        {
            int delta;
            switch(action){case ReputationAction.Kindness:delta=1;break;case ReputationAction.Monster:delta=2;break;case ReputationAction.Assault:delta=-10;break;case ReputationAction.Knockout:delta=-50;break;case ReputationAction.Theft:delta=-15;break;case ReputationAction.Destruction:delta=-20;break;default:return 0;}
            if(action==ReputationAction.Assault){if(double.IsNaN(now)||double.IsInfinity(now))return 0;if(assaults.TryGetValue(subject,out double previous)&&now-previous<30)return 0;assaults[subject]=now;}
            int old=Score;Score=Math.Max(-1000,Math.Min(1000,Score+delta));return Score-old;
        }
    }
}
