import React, { useMemo, useState } from "react";
import {
  SafeAreaView, View, Text, ScrollView, Pressable, StatusBar,
  StyleSheet, TextInput, Alert
} from "react-native";

type Tab = "Início" | "Conteúdos" | "Radar" | "Nexo IA" | "Resultados";
type Content = { id: number; title: string; type: "Post" | "Vídeo"; platform: string; status: "Rascunho" | "Pendente" };

const C = {
  bg: "#071426", panel: "#10233D", panel2: "#132B49", blue: "#168BFF",
  orange: "#FF8A24", white: "#F4F7FB", muted: "#91A4BD", line: "#233D5C",
  green: "#32C48D"
};

const initialContents: Content[] = [
  { id: 1, title: "Produto em destaque", type: "Post", platform: "Instagram", status: "Rascunho" },
  { id: 2, title: "Demonstração rápida", type: "Vídeo", platform: "TikTok", status: "Rascunho" },
  { id: 3, title: "Achado do dia", type: "Post", platform: "Shopee Vídeo", status: "Pendente" },
];

const tabs: Tab[] = ["Início", "Conteúdos", "Radar", "Nexo IA", "Resultados"];

export default function App() {
  const [tab, setTab] = useState<Tab>("Início");
  const [contents, setContents] = useState<Content[]>(initialContents);
  const [prompt, setPrompt] = useState("");

  const stats = useMemo(() => ({
    total: contents.length,
    drafts: contents.filter(x => x.status === "Rascunho").length,
    pending: contents.filter(x => x.status === "Pendente").length
  }), [contents]);

  function addContent() {
    const next = contents.length + 1;
    const type = next % 2 ? "Post" : "Vídeo";
    const platform = ["Instagram", "TikTok", "Shopee Vídeo"][(next - 1) % 3];
    setContents(prev => [{ id: Date.now(), title: `Novo conteúdo ${next}`, type, platform, status: "Rascunho" }, ...prev]);
    Alert.alert("Conteúdo criado", "Um novo rascunho local foi adicionado. A geração de mídia e a integração Shopee serão conectadas nas próximas etapas.");
  }

  function sendPrompt() {
    if (!prompt.trim()) return;
    Alert.alert("Nexo IA", "A interface de comandos está pronta. Para responder com IA de verdade, vamos conectar um provedor seguro no backend na próxima etapa.");
    setPrompt("");
  }

  const Header = () => (
    <View style={s.header}>
      <View>
        <Text style={s.brand}>NEXO<Text style={{color:C.orange}}>.</Text></Text>
        <Text style={s.subbrand}>CENTRAL DE AFILIADOS</Text>
      </View>
      <View style={s.avatar}><Text style={s.avatarText}>N</Text></View>
    </View>
  );

  const Metric = ({label, value, accent=C.blue}: {label:string; value:string; accent?:string}) => (
    <View style={s.metric}>
      <View style={[s.metricDot,{backgroundColor:accent}]} />
      <Text style={s.metricValue}>{value}</Text>
      <Text style={s.metricLabel}>{label}</Text>
    </View>
  );

  const ContentCard = ({item}: {item:Content}) => (
    <View style={s.contentCard}>
      <View style={s.contentIcon}><Text style={{fontSize:19}}>{item.type === "Post" ? "▧" : "▶"}</Text></View>
      <View style={{flex:1}}>
        <Text style={s.cardTitle}>{item.title}</Text>
        <Text style={s.muted}>{item.type} · {item.platform}</Text>
        <Text style={s.status}>{item.status}</Text>
      </View>
      <Text style={{color:C.muted,fontSize:18}}>›</Text>
    </View>
  );

  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="light-content" backgroundColor={C.bg} />
      <Header />
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        {tab === "Início" && <>
          <View style={s.welcome}>
            <Text style={s.eyebrow}>SEU PAINEL</Text>
            <Text style={s.heading}>Vamos fazer acontecer.</Text>
            <Text style={s.muted}>Seu centro de criação e gestão de afiliados.</Text>
          </View>
          <View style={s.hero}>
            <View style={{flex:1}}>
              <Text style={s.heroLabel}>META DIÁRIA</Text>
              <Text style={s.heroNumber}>{stats.total}<Text style={s.heroOf}> / 25</Text></Text>
              <Text style={s.heroCaption}>Conteúdos cadastrados neste protótipo</Text>
            </View>
            <View style={s.progressCircle}><Text style={s.progressText}>{Math.min(100,Math.round(stats.total/25*100))}%</Text></View>
          </View>
          <View style={s.metricsRow}>
            <Metric label="Rascunhos" value={String(stats.drafts)} />
            <Metric label="Pendentes" value={String(stats.pending)} accent={C.orange} />
            <Metric label="Publicados" value="—" accent={C.green} />
          </View>
          <Section title="Acesso rápido" />
          <View style={s.quickGrid}>
            {[
              ["▧","Central de conteúdo","Conteúdos"],
              ["⌕","Radar Shopee","Radar"],
              ["✦","Nexo IA","Nexo IA"],
              ["↗","Resultados","Resultados"]
            ].map(([icon,label,dest]) => (
              <Pressable key={label} style={s.quickCard} onPress={() => setTab(dest as Tab)}>
                <Text style={s.quickIcon}>{icon}</Text><Text style={s.quickTitle}>{label}</Text><Text style={s.quickArrow}>Abrir ›</Text>
              </Pressable>
            ))}
          </View>
          <Section title="Atividade recente" action="Ver conteúdos" onAction={() => setTab("Conteúdos")} />
          {contents.slice(0,2).map(item => <ContentCard key={item.id} item={item} />)}
          <View style={s.note}><Text style={s.noteTitle}>NEXO GUARDIAN</Text><Text style={s.muted}>Monitoramento ainda não conectado. Nesta fase, nenhum serviço externo está sendo monitorado.</Text></View>
        </>}

        {tab === "Conteúdos" && <>
          <Text style={s.eyebrow}>PRODUÇÃO</Text><Text style={s.heading}>Central de conteúdo</Text>
          <Text style={[s.muted,{marginBottom:18}]}>Organize seus posts e vídeos em um só lugar.</Text>
          <Pressable style={s.primaryButton} onPress={addContent}><Text style={s.primaryText}>＋  Criar rascunho</Text></Pressable>
          <View style={s.metricsRow}><Metric label="Total" value={String(stats.total)} /><Metric label="Rascunhos" value={String(stats.drafts)} /><Metric label="Pendentes" value={String(stats.pending)} accent={C.orange}/></View>
          <Section title="Seus conteúdos" />
          {contents.map(item => <ContentCard key={item.id} item={item} />)}
          <Text style={s.footnote}>Os itens atuais são exemplos locais para testar a interface. Ainda não são conteúdos gerados nem publicados.</Text>
        </>}

        {tab === "Radar" && <>
          <Text style={s.eyebrow}>DESCOBERTA</Text><Text style={s.heading}>Radar Shopee</Text>
          <Text style={s.muted}>Encontre oportunidades para divulgar.</Text>
          <View style={s.emptyState}><Text style={s.emptyIcon}>⌕</Text><Text style={s.cardTitle}>Radar aguardando conexão</Text><Text style={s.muted}>A API da Shopee não está conectada. Na próxima etapa vamos preparar importação de dados e integração autorizada, sem inventar preços ou comissões.</Text></View>
          <View style={s.note}><Text style={s.noteTitle}>O que será analisado</Text><Text style={s.muted}>Relevância · avaliações · comissão disponível · preço confirmado · potencial comercial.</Text></View>
        </>}

        {tab === "Nexo IA" && <>
          <Text style={s.eyebrow}>ASSISTENTE</Text><Text style={s.heading}>Nexo IA</Text>
          <Text style={[s.muted,{marginBottom:18}]}>Seu espaço para planejar e criar.</Text>
          <View style={s.chatBubble}><Text style={s.chatName}>NEXO</Text><Text style={s.chatText}>Olá! Estou pronto para receber suas ideias. A conexão com o modelo de IA será configurada no backend para proteger suas chaves.</Text></View>
          <View style={s.inputBox}><TextInput value={prompt} onChangeText={setPrompt} placeholder="Ex.: crie uma legenda para este produto..." placeholderTextColor={C.muted} style={s.input} multiline/><Pressable onPress={sendPrompt} style={s.send}><Text style={{color:"#071426",fontWeight:"900"}}>↑</Text></Pressable></View>
          <Text style={s.footnote}>Nesta versão, o envio é demonstrativo e não chama um serviço de IA.</Text>
        </>}

        {tab === "Resultados" && <>
          <Text style={s.eyebrow}>DESEMPENHO</Text><Text style={s.heading}>Resultados</Text>
          <Text style={s.muted}>Acompanhe seus números com transparência.</Text>
          <View style={s.emptyState}><Text style={s.emptyIcon}>↗</Text><Text style={s.cardTitle}>Aguardando dados</Text><Text style={s.muted}>Cliques, vendas e comissões aparecerão aqui quando forem importados de relatórios ou recebidos por uma integração oficial.</Text></View>
          <View style={s.metricsRow}><Metric label="Cliques" value="—"/><Metric label="Vendas" value="—" accent={C.green}/><Metric label="Comissões" value="—" accent={C.orange}/></View>
          <Text style={s.footnote}>Nenhum resultado foi presumido ou inventado.</Text>
        </>}
      </ScrollView>
      <View style={s.nav}>
        {tabs.map((item,i) => (
          <Pressable key={item} style={s.navItem} onPress={() => setTab(item)}>
            <Text style={[s.navIcon,{color:tab===item?C.orange:C.muted}]}>{["⌂","▧","⌕","✦","↗"][i]}</Text>
            <Text style={[s.navLabel,{color:tab===item?C.white:C.muted}]}>{item}</Text>
            {tab===item && <View style={s.navActive}/>}
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

function Section({title,action,onAction}:{title:string;action?:string;onAction?:()=>void}) {
  return <View style={s.section}><Text style={s.sectionTitle}>{title}</Text>{action && <Pressable onPress={onAction}><Text style={s.sectionAction}>{action} ›</Text></Pressable>}</View>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg}, header:{paddingHorizontal:20,paddingTop:12,paddingBottom:14,flexDirection:"row",alignItems:"center",justifyContent:"space-between",borderBottomWidth:1,borderColor:C.line},
  brand:{fontSize:27,fontWeight:"900",letterSpacing:2,color:C.white},subbrand:{fontSize:8,letterSpacing:2,color:C.muted,marginTop:1},avatar:{width:36,height:36,borderRadius:13,backgroundColor:C.panel2,borderWidth:1,borderColor:C.blue,alignItems:"center",justifyContent:"center"},avatarText:{color:C.white,fontWeight:"800"},
  scroll:{padding:20,paddingBottom:28},welcome:{marginBottom:18},eyebrow:{color:C.blue,fontSize:10,fontWeight:"900",letterSpacing:2,marginBottom:7},heading:{color:C.white,fontSize:25,fontWeight:"800",marginBottom:6},muted:{color:C.muted,fontSize:12,lineHeight:18},
  hero:{backgroundColor:C.panel,borderRadius:20,padding:18,borderWidth:1,borderColor:"#1A4772",flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginBottom:12},heroLabel:{color:C.orange,fontSize:10,fontWeight:"900",letterSpacing:1.5},heroNumber:{color:C.white,fontSize:38,fontWeight:"900",marginTop:5},heroOf:{fontSize:18,color:C.muted},heroCaption:{color:C.muted,fontSize:10},progressCircle:{width:68,height:68,borderRadius:34,borderWidth:5,borderColor:C.blue,alignItems:"center",justifyContent:"center"},progressText:{color:C.white,fontWeight:"900",fontSize:15},
  metricsRow:{flexDirection:"row",gap:9,marginBottom:20},metric:{flex:1,backgroundColor:C.panel,borderRadius:14,padding:12,borderWidth:1,borderColor:C.line},metricDot:{width:7,height:7,borderRadius:4,marginBottom:9},metricValue:{color:C.white,fontSize:21,fontWeight:"800"},metricLabel:{color:C.muted,fontSize:10,marginTop:3},
  section:{flexDirection:"row",alignItems:"center",justifyContent:"space-between",marginTop:7,marginBottom:12},sectionTitle:{color:C.white,fontSize:15,fontWeight:"800"},sectionAction:{color:C.blue,fontSize:11,fontWeight:"700"},
  quickGrid:{flexDirection:"row",flexWrap:"wrap",gap:10,marginBottom:20},quickCard:{width:"48%",minHeight:108,backgroundColor:C.panel,borderRadius:15,padding:13,borderWidth:1,borderColor:C.line},quickIcon:{color:C.orange,fontSize:22,marginBottom:8},quickTitle:{color:C.white,fontSize:12,fontWeight:"800"},quickArrow:{color:C.blue,fontSize:10,marginTop:8},
  contentCard:{backgroundColor:C.panel,borderRadius:14,padding:12,marginBottom:9,flexDirection:"row",alignItems:"center",gap:11,borderWidth:1,borderColor:C.line},contentIcon:{width:42,height:42,borderRadius:12,backgroundColor:C.panel2,alignItems:"center",justifyContent:"center"},cardTitle:{color:C.white,fontSize:12,fontWeight:"800",marginBottom:4},status:{color:C.orange,fontSize:10,marginTop:4,fontWeight:"700"},
  note:{backgroundColor:"#0C1D32",borderRadius:14,padding:14,borderLeftWidth:3,borderLeftColor:C.orange,marginTop:12},noteTitle:{color:C.orange,fontSize:10,fontWeight:"900",letterSpacing:1,marginBottom:6},
  primaryButton:{backgroundColor:C.orange,padding:14,borderRadius:13,alignItems:"center",marginBottom:16},primaryText:{color:"#071426",fontSize:13,fontWeight:"900"},
  footnote:{color:C.muted,fontSize:10,lineHeight:16,marginTop:12},emptyState:{backgroundColor:C.panel,borderRadius:18,padding:22,alignItems:"center",borderWidth:1,borderColor:C.line,marginTop:22,marginBottom:16},emptyIcon:{fontSize:34,color:C.blue,marginBottom:12},
  chatBubble:{backgroundColor:C.panel,borderRadius:16,padding:16,borderWidth:1,borderColor:C.line,marginTop:12},chatName:{color:C.orange,fontSize:10,fontWeight:"900",letterSpacing:1,marginBottom:8},chatText:{color:C.white,fontSize:13,lineHeight:20},inputBox:{marginTop:14,backgroundColor:C.panel,borderWidth:1,borderColor:C.line,borderRadius:15,padding:9,flexDirection:"row",alignItems:"center"},input:{flex:1,color:C.white,minHeight:42,maxHeight:100,paddingHorizontal:8,fontSize:12},send:{width:36,height:36,borderRadius:12,backgroundColor:C.orange,alignItems:"center",justifyContent:"center"},
  nav:{flexDirection:"row",backgroundColor:"#091A2D",borderTopWidth:1,borderColor:C.line,paddingTop:9,paddingBottom:7},navItem:{flex:1,alignItems:"center",gap:3},navIcon:{fontSize:19},navLabel:{fontSize:9,fontWeight:"700"},navActive:{width:16,height:3,borderRadius:2,backgroundColor:C.orange,marginTop:2}
});
