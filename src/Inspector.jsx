import { defineComponent, shallowRef, triggerRef } from 'vue';
import { InspectorComponent, ColorPickerComponent, EdgePropertyMappingsInspectorComponent } from "@visuallyjs/browser-ui-vue";
import { Node, Edge } from "@visuallyjs/browser-ui";
import { LINE_WIDTHS, PROPERTY_COLOR, PROPERTY_FILL, PROPERTY_LABEL, PROPERTY_OUTLINE, PROPERTY_OUTLINE_WIDTH, PROPERTY_TEXT } from "./constants.ts";
const FlowchartInspector = defineComponent({
  name: "FlowchartInspector",
  inheritAttrs: false,
  props: [],
  setup() {
    const selection = shallowRef(null);
    function updateSelection(value) {
      selection.value = value;
      triggerRef(selection);
    }
    const renderSelection = current => <>

            {current?.objectType === Node.objectType && <>
                {current?.type !== "label" && <><div class="vjs-inspector-section">
                    <div>Label</div>
                    <input type="text" vjs-att={PROPERTY_LABEL} vjs-focus="true" />
                </div>
                    <div class="vjs-inspector-section">
                        <div>Fill Color</div>
                        <ColorPickerComponent propertyName={PROPERTY_FILL} />
                    </div>

                    <div class="vjs-inspector-section">
                        <div>Outline Color</div>
                        <ColorPickerComponent propertyName={PROPERTY_OUTLINE} />
                    </div>

                    <div class="vjs-inspector-section">
                        <div>Outline width</div>
                        <select vjs-att={PROPERTY_OUTLINE_WIDTH} vjs-datatype="integer">
                            {LINE_WIDTHS.map(lw => <option key={lw} value={lw}>{lw}</option>)}
                        </select>
                    </div>
                </>}

                {current?.type === "label" && <>
                    <div class="vjs-inspector-section">
                        <div>Text</div>
                        <input type="text" vjs-att={PROPERTY_TEXT} vjs-focus="true" />
                        <label><input type="checkbox" vjs-att="scaled" vjs-default="true" /><span>Scaled</span></label>
                    </div>
                    <div class="vjs-inspector-section">
                        <div>Background Color</div>
                        <ColorPickerComponent propertyName="fill" />
                    </div>
                </>}

                <div class="vjs-inspector-section">
                    <div>Text Color</div>
                    <ColorPickerComponent propertyName={PROPERTY_COLOR} />
                </div>
            </>}

            {current?.objectType === Edge.objectType && <>
                <div class="vjs-inspector-section">
                    <div>Label</div>
                    <input type="text" vjs-att={PROPERTY_LABEL} />
                </div>

                <EdgePropertyMappingsInspectorComponent />

            </>}

        </>;
    return () => <InspectorComponent class="vjs-flowchart-inspector" onUpdate:modelValue={updateSelection}>{() => selection.value != null ? renderSelection(selection.value) : null}</InspectorComponent>;
  }
});
export default FlowchartInspector;
