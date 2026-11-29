import { expect, test } from "bun:test"
import { convertCircuitJsonToGeometry } from "../lib/convertCircuitJsonToGeometry"

test("preserves cutout union when a polygon cutout has clockwise vertex winding", () => {
  const geometry = convertCircuitJsonToGeometry([
    {
      type: "pcb_board",
      pcb_board_id: "board_1",
      center: { x: 0, y: 0 },
      width: 20,
      height: 20,
      thickness: 1.6,
      num_layers: 2,
      material: "fr4",
    },
    {
      type: "pcb_cutout",
      pcb_cutout_id: "cutout_rect",
      shape: "rect",
      center: { x: -4, y: 0 },
      width: 2,
      height: 2,
    },
    {
      type: "pcb_cutout",
      pcb_cutout_id: "cutout_cw_poly",
      shape: "polygon",
      points: [
        { x: 2, y: -1 },
        { x: 2, y: 1 },
        { x: 4, y: 1 },
        { x: 4, y: -1 },
      ],
    },
  ])

  expect(geometry.cutout).toBeDefined()
  expect(geometry.cutout?.faces.size).toBe(2)
  expect(geometry.cutout?.area()).toBeCloseTo(8, 6)
})
