import { defineComponent, computed } from 'vue';
import { ControlsComponent, SurfaceComponent, ShapePaletteComponent, MiniviewComponent, SurfaceProvider, ExportControlsComponent } from "@visuallyjs/browser-ui-vue";
import { FLOWCHART_SHAPES, BASIC_SHAPES, CONNECTOR_TYPE_ORTHOGONAL, FlowchartBasicEdgeMappings } from "@visuallyjs/browser-ui";
import FlowchartInspector from "./Inspector.jsx";
import MermaidModal from "./MermaidModal.jsx";
const imageDimensions = [{
  width: 3000
}, {
  width: 1200
}, {
  width: 800
}];
const paletteIconSize = {
  width: 48,
  height: 36
};
const App = defineComponent({
  name: "App",
  inheritAttrs: false,
  props: ["url", "hidePalette", "hideInspector"],
  setup(props) {
    const diagramOptions = computed(() => ({
      zoomToFit: true,
      grid: {
        size: {
          width: 50,
          height: 50
        }
      },
      edges: {
        showLabels: true,
        avoidVertices: true,
        propertyMappings: FlowchartBasicEdgeMappings({
          lineThickness: true
        }),
        allowUnattached: true,
        connector: {
          type: CONNECTOR_TYPE_ORTHOGONAL,
          options: {
            cornerRadius: 10
          }
        }
      },
      profile: {
        type: "diagram",
        lasso: true,
        cells: {
          rotationStops: 4
        }
      },
      vertices: {
        shapes: {
          sets: [FLOWCHART_SHAPES, BASIC_SHAPES]
        }
      }
    }));
    const modelOptions = computed(() => ({
      beforeStartConnect: () => ({
        markers: "targetArrow"
      })
    }));
    return () => <div class="vjs-flowchart">
        <SurfaceProvider>{() => <>
            {props.hideInspector !== true && <FlowchartInspector />}
            <div class="vjs-flowchart-canvas">
                <SurfaceComponent options={diagramOptions.value} modelOptions={modelOptions.value} url={props.url}>{() => <>
                    <ControlsComponent />
                    <ExportControlsComponent imageOptions={{
                  dimensions: imageDimensions
                }} />
                    <MermaidModal />
                    <MiniviewComponent class="vjs-flowchart-miniview" />
                </>}</SurfaceComponent>
            </div>
            {props.hidePalette !== true && <div class="vjs-flowchart-palette">
                <ShapePaletteComponent iconSize={paletteIconSize} showLabels={true} allowDropOnEdge={true} />
            </div>}


        </>}</SurfaceProvider>
    </div>;
  }
});
export default App;
