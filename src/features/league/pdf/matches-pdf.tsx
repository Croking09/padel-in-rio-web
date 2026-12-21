import "server-only";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { ReactElement } from "react";
import type { Match } from "@/features/league/types/match";
import { getMatchSetCombos } from "@/features/league/utils/match";

const CELL_HEIGHT = 22;
const BORDER = 1;
const BORDER_COLOR = "#000";

const styles = StyleSheet.create({
  page: {
    padding: 24,
    fontSize: 10,
    flexDirection: "column",
  },

  jornadaTitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 16,
    fontWeight: "bold",
  },

  category: {
    marginBottom: 14,
  },

  categoryTitle: {
    fontSize: 12,
    marginBottom: 6,
    fontWeight: "bold",
  },

  matchRow: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 6,
  },

  combo: {
    width: "33.33%",
    paddingHorizontal: 2,
  },

  comboInner: {
    flexDirection: "row",
    width: "100%",
  },

  sideCell: {
    width: "10%",
    height: CELL_HEIGHT * 2,
    borderTopWidth: BORDER,
    borderBottomWidth: BORDER,
    borderLeftWidth: BORDER,
    borderRightWidth: 0,
    borderColor: BORDER_COLOR,
    alignItems: "center",
    justifyContent: "center",
  },

  sideCellRight: {
    width: "10%",
    height: CELL_HEIGHT * 2,
    borderTopWidth: BORDER,
    borderBottomWidth: BORDER,
    borderLeftWidth: 0,
    borderRightWidth: BORDER,
    borderColor: BORDER_COLOR,
    alignItems: "center",
    justifyContent: "center",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    width: "80%",
  },

  cellTopLeft: {
    width: "50%",
    height: CELL_HEIGHT,
    borderTopWidth: BORDER,
    borderBottomWidth: BORDER,
    borderLeftWidth: BORDER,
    borderRightWidth: BORDER,
    borderColor: BORDER_COLOR,
    alignItems: "center",
    justifyContent: "center",
  },

  cellTopRight: {
    width: "50%",
    height: CELL_HEIGHT,
    borderTopWidth: BORDER,
    borderBottomWidth: BORDER,
    borderLeftWidth: 0,
    borderRightWidth: BORDER,
    borderColor: BORDER_COLOR,
    alignItems: "center",
    justifyContent: "center",
  },

  cellBottomLeft: {
    width: "50%",
    height: CELL_HEIGHT,
    borderTopWidth: 0,
    borderBottomWidth: BORDER,
    borderLeftWidth: BORDER,
    borderRightWidth: BORDER,
    borderColor: BORDER_COLOR,
    alignItems: "center",
    justifyContent: "center",
  },

  cellBottomRight: {
    width: "50%",
    height: CELL_HEIGHT,
    borderTopWidth: 0,
    borderBottomWidth: BORDER,
    borderLeftWidth: 0,
    borderRightWidth: BORDER,
    borderColor: BORDER_COLOR,
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    fontSize: 9,
  },
});

export function MatchesPdf({ matches }: { matches: Match[] }): ReactElement {
  const matchesByDay = Object.groupBy(matches, (match) =>
    String(match.matchday),
  );

  return (
    <Document>
      {Object.entries(matchesByDay)
        .sort(([a], [b]) => Number(a) - Number(b))
        .map(([day, dayMatches]) => {
          const categories = Object.groupBy(
            dayMatches!,
            (match) => match.category.name,
          );

          return (
            <Page key={day} size="A4" style={styles.page}>
              <Text style={styles.jornadaTitle}>Jornada {day}</Text>

              {Object.entries(categories).map(([category, categoryMatches]) => (
                <View key={category} style={styles.category}>
                  <Text style={styles.categoryTitle}>{category}</Text>

                  {categoryMatches!.map((match) => {
                    const combos = getMatchSetCombos(match.players);

                    return (
                      <View key={match.id} style={styles.matchRow}>
                        {combos.map((combo, i) => (
                          <View key={i} style={styles.combo}>
                            <View style={styles.comboInner}>
                              <View style={styles.sideCell}>
                                <Text style={styles.text}> </Text>
                              </View>

                              <View style={styles.grid}>
                                <View style={styles.cellTopLeft}>
                                  <Text style={styles.text}>
                                    {combo[0].nickname ?? combo[0].full_name}
                                  </Text>
                                </View>

                                <View style={styles.cellTopRight}>
                                  <Text style={styles.text}>
                                    {combo[2].nickname ?? combo[2].full_name}
                                  </Text>
                                </View>

                                <View style={styles.cellBottomLeft}>
                                  <Text style={styles.text}>
                                    {combo[1].nickname ?? combo[1].full_name}
                                  </Text>
                                </View>

                                <View style={styles.cellBottomRight}>
                                  <Text style={styles.text}>
                                    {combo[3].nickname ?? combo[3].full_name}
                                  </Text>
                                </View>
                              </View>

                              <View style={styles.sideCellRight}>
                                <Text style={styles.text}> </Text>
                              </View>
                            </View>
                          </View>
                        ))}
                      </View>
                    );
                  })}
                </View>
              ))}
            </Page>
          );
        })}
    </Document>
  );
}
