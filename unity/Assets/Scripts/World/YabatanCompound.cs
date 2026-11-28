using UnityEngine;
namespace AnotherWorld.World
{
    // Public website location: source yabatan-church.js, revision 55e872f7.
    // This scene intentionally contains no private history, leaders or quest revelations.
    public static class YabatanCompound
    {
        public static Transform Root {get;private set;}
        public static Transform Believers {get;private set;}
        public static readonly Vector3 Origin=new Vector3(-1508,0,-1349);
        public static bool InsideCathedral(Vector3 point){var p=point-Origin;return Mathf.Abs(p.x)<13.5f&&p.z>-9&&p.z<41&&p.y>=0&&p.y<21;}
        public static void Build(Transform scenery,Transform moving)
        {
            var root=new GameObject("Yabatan Church").transform;root.SetParent(scenery.parent,false);root.position=Origin;Root=root;
            Believers=new GameObject("Yabatan exterior residents").transform;Believers.SetParent(moving.parent,false);
            var stone=WorldShapes.Material("Yabatan basalt",new Color(.3f,.33f,.38f),"stone");
            var trim=WorldShapes.Material("Yabatan cut stone",new Color(.45f,.47f,.5f),"stone");
            var paving=WorldShapes.Material("Yabatan flagstone",new Color(.23f,.25f,.28f),"paving");
            var snow=WorldShapes.Material("Yabatan frozen ground",new Color(.73f,.8f,.84f));
            var wood=WorldShapes.Material("Yabatan dark oak",new Color(.3f,.16f,.09f),"wood");
            var carpet=WorldShapes.Material("Yabatan carpet",new Color(.27f,.025f,.045f));
            var ember=WorldShapes.Material("Yabatan window glow",new Color(.56f,.045f,.065f));ember.EnableKeyword("_EMISSION");ember.SetColor("_EmissionColor",new Color(.65f,.035f,.045f)*1.5f);
            Box(root,"Frozen foundation",120,.4f,140,0,-.2f,0,snow);
            Box(root,"Courtyard foundation",88,.12f,108,0,.06f,0,paving);
            // Enclosure with a real eight metre entrance; no wall collider crosses the opening.
            Box(root,"West enclosure",1.4f,5,108,-44,2.5f,0,stone);Box(root,"East enclosure",1.4f,5,108,44,2.5f,0,stone);
            Box(root,"North enclosure",88,5,1.4f,0,2.5f,54,stone);
            foreach(int side in new[]{-1,1}){
                Box(root,"Gate wall",40,5,1.4f,side*24,2.5f,-54,stone);
                Tower(root,new Vector3(side*40,0,-50),stone,trim,14);
                Tower(root,new Vector3(side*40,0,50),stone,trim,12);
            }
            Box(root,"Gate lintel",9.4f,1.1f,1.4f,0,5.5f,-54,trim);
            WorldShapes.Label(root,"YABATAN",new Vector3(0,5.5f,-54.75f),.28f);
            // Cathedral occupies the northern half of the courtyard; the aisle is unobstructed.
            var nave=new GameObject("Cathedral interior").transform;nave.SetParent(root,false);nave.localPosition=new Vector3(0,0,16);
            Box(nave,"Cathedral floor",28,.2f,50,0,.1f,0,paving);
            Box(nave,"North wall",28,13,1,0,6.5f,25,stone);
            foreach(int side in new[]{-1,1}){
                Box(nave,"Entrance pier",10.8f,13,1,side*8.6f,6.5f,-25,stone);
                Box(nave,"Entrance lintel",6.4f,6,1,0,10,-25,stone);
                for(int bay=0;bay<8;bay++){
                    float z=-23+bay*6;
                    Box(nave,"Nave buttress",1.8f,13,1.4f,side*14,6.5f,z,trim);
                    Box(nave,"Wall below window",.8f,3,4.6f,side*14,1.5f,z+3,stone);
                    Box(nave,"Wall above window",.8f,3,4.6f,side*14,11.5f,z+3,stone);
                    // Recessed tall windows use a thin panel between structural wall pieces.
                    Box(nave,"Crimson window",.15f,7,4.5f,side*14,6.5f,z+3,ember,false);
                    Box(nave,"Window mullion",.24f,7.3f,.12f,side*13.85f,6.5f,z+3,trim,false);
                    Box(nave,"Window transom",.24f,.12f,4.5f,side*13.85f,6,z+3,trim,false);
                    var brace=Box(nave,"Flying buttress",4.5f,.65f,1.1f,side*16,6,z,trim);brace.transform.localRotation=Quaternion.Euler(0,0,side*48);
                    Box(nave,"Buttress foot",1.2f,6,1.6f,side*17.3f,3,z,stone);
                }
                var roof=Box(nave,"Pitched slate roof",16.2f,.45f,52,side*7,16.8f,0,stone);roof.transform.localRotation=Quaternion.Euler(0,0,-side*29);
                Tower(nave,new Vector3(side*10,0,-23),stone,trim,21);
                // Permanent open door leaves stand clear of the six metre opening.
                Box(nave,"Open carved oak door",.22f,6.7f,3,side*3.1f,3.5f,-26.4f,wood);
                for(int row=0;row<7;row++){
                    float z=-16+row*4.2f;
                    Box(nave,"Pew seat",8,.28f,.85f,side*7,.65f,z,wood);
                    Box(nave,"Pew back",8,1,.18f,side*7,1,z-.38f,wood);
                    for(int leg=-1;leg<=1;leg+=2)Box(nave,"Pew support",.3f,.6f,.7f,side*7+leg*3.4f,.3f,z,wood);
                }
            }
            Gable(nave,-25,stone);Gable(nave,25,stone);
            Box(nave,"Central aisle runner",4,.025f,43,0,.215f,-2,carpet,false);
            Box(nave,"Altar dais",12,.25f,6,0,.325f,19,paving);
            Box(nave,"Stone altar",6,1.3f,2,0,1.1f,19,stone);
            Box(nave,"Altar cloth",6.1f,.035f,2.1f,0,1.77f,19,carpet,false);
            Tower(nave,new Vector3(0,0,22),stone,trim,32);
            for(int side=-1;side<=1;side+=2)for(int n=0;n<4;n++){
                var at=new Vector3(side*(1+n*.45f),1.9f,19);
                Box(nave,"Altar candle",.1f,.35f,.1f,at.x,at.y,at.z,trim,false);
                WorldShapes.Sphere(nave,"Candle flame",new Vector3(.09f,.18f,.09f),at+Vector3.up*.25f,ember);
            }
            LightAt(nave,new Vector3(0,5,-12),new Color(1,.7f,.5f),45,28);
            LightAt(nave,new Vector3(0,5,15),new Color(1,.6f,.4f),45,28);
            LightAt(nave,new Vector3(-8,5,2),new Color(1,.65f,.45f),35,22);
            LightAt(nave,new Vector3(8,5,2),new Color(1,.65f,.45f),35,22);
            // Courtyard ritual circle is visible scenery, not an invented quest or reward.
            for(int i=0;i<24;i++){
                float a=i*Mathf.PI/12;var slab=Box(root,"Circle inlay",.7f,.03f,1.6f,Mathf.Sin(a)*9,.15f,-26+Mathf.Cos(a)*9,trim,false);slab.transform.localRotation=Quaternion.Euler(0,a*Mathf.Rad2Deg,0);
            }
            for(int i=0;i<8;i++){
                Vector3 p=Origin+(i<4?new Vector3(i%2==0?-7:7,.25f,-44+i/2*10):new Vector3(i%2==0?-6:6,.25f,11+(i-4)/2*8));
                var resident=WorldShapes.Person(Believers,new Color(.12f,.045f,.075f));resident.name="Yabatan believer";resident.position=p;
                var walker=resident.gameObject.AddComponent<Traffic.CrossingWalker>();walker.Waypoints=i<4?new[]{p,p+Vector3.forward*2}:new[]{p,p};walker.WalkSpeed=i<4?.65f:0;
                var reputation=resident.gameObject.AddComponent<ResidentReputation>();reputation.Yabatan=true;reputation.StableId=100000+i;
            }
            var place=root.gameObject.AddComponent<WorldFacility>();place.Name="Yabatan Church";place.Kind="church";place.Door=Origin+new Vector3(0,.3f,-58);place.HasLookAt=true;place.LookAt=Origin;place.Action="Visit the compound";place.Description="A fortified church on the frozen plain. Walk through the courtyard into the cathedral and speak to the believers. Their welcome depends on your reputation.";
            CityServices.Instance.Places.Add(place);
            StaticBatchingUtility.Combine(root.gameObject);
        }
        static void Gable(Transform parent,float z,Material material)
        {
            var mesh=new Mesh{name="Closed cathedral gable"};
            mesh.vertices=new[]{new Vector3(-14,13,z),new Vector3(14,13,z),new Vector3(0,20.7f,z),new Vector3(-14,13,z),new Vector3(14,13,z),new Vector3(0,20.7f,z)};
            mesh.triangles=new[]{0,1,2,5,4,3};mesh.uv=new[]{new Vector2(0,0),new Vector2(14,0),new Vector2(7,4),new Vector2(0,0),new Vector2(14,0),new Vector2(7,4)};mesh.RecalculateNormals();mesh.RecalculateBounds();
            var go=new GameObject("Closed roof end");go.transform.SetParent(parent,false);go.AddComponent<MeshFilter>().sharedMesh=mesh;go.AddComponent<MeshRenderer>().sharedMaterial=material;go.AddComponent<MeshCollider>().sharedMesh=mesh;go.isStatic=true;
        }
        static GameObject Box(Transform p,string name,float w,float h,float d,float x,float y,float z,Material m,bool solid=true)=>WorldShapes.Box(p,name,new Vector3(w,h,d),new Vector3(x,y,z),m,solid);
        static void Tower(Transform p,Vector3 at,Material stone,Material trim,float height)
        {
            Box(p,"Square tower",5,height,5,at.x,height*.5f,at.z,stone);
            Box(p,"Tower cornice",5.6f,.5f,5.6f,at.x,height,at.z,trim);
            var cone=SmoothShapes.Profile("Yabatan spire",new[]{new Vector2(3,0),new Vector2(0,9)},4);
            SmoothShapes.Part(p,"Slate spire",cone,Vector3.one,at+Vector3.up*(height+.25f),stone,true);
        }
        static void LightAt(Transform p,Vector3 at,Color color,float intensity,float range)
        {
            var go=new GameObject("Cathedral lantern light");go.transform.SetParent(p,false);go.transform.localPosition=at;var light=go.AddComponent<Light>();light.type=LightType.Point;light.color=color;light.intensity=intensity;light.range=range;light.shadows=LightShadows.None;
        }
    }
}
